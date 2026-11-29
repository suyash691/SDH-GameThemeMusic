import { useParams } from '@decky/ui'
import { Component, ReactElement, ReactNode, useEffect } from 'react'

import useThemeMusic from '../../hooks/useThemeMusic'
import { useSettings } from '../../hooks/useSettings'
import { getCache } from '../../cache/musicCache'
import useAudioPlayer from '../../hooks/useAudioPlayer'
import { getEffectiveVolume } from '../../utils'
import { useAudioLoaderCompatState } from '../../state/AudioLoaderCompatState'
import { diagnostics } from '../../lib/diagnostics'

class ThemePlayerErrorBoundary extends Component<
  { children?: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('ThemePlayer error:', error)
    diagnostics.fail('gamePage', error)
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function ThemePlayerInner(): ReactElement {
  const { settings, isLoading: settingsIsLoading } = useSettings()
  const { appid } = useParams<{ appid: string }>()
  const appId = parseInt(appid)
  const { setCurrentAppId } = useAudioLoaderCompatState()
  const { audio } = useThemeMusic(appId)
  const audioPlayer = useAudioPlayer(audio.audioUrl)

  // Publish the open game page and record that the route patch mounted us.
  useEffect(() => {
    setCurrentAppId(appId)
    diagnostics.ok('gamePage', `mounted on app ${appId}`)
    return () => setCurrentAppId(null)
  }, [appId])

  useEffect(() => {
    async function getData() {
      const cache = await getCache(appId)
      audioPlayer.setVolume(getEffectiveVolume(settings.volume, cache?.volume))
    }
    if (!settingsIsLoading) {
      getData()
    }
  }, [settingsIsLoading])

  useEffect(() => {
    if (audio?.audioUrl?.length && audioPlayer.isReady) {
      audioPlayer.play()
    }
  }, [audio?.audioUrl, audioPlayer.isReady])

  return <></>
}

export default function ThemePlayer(): ReactElement {
  return (
    <ThemePlayerErrorBoundary>
      <ThemePlayerInner />
    </ThemePlayerErrorBoundary>
  )
}
