import { afterPatch } from '@decky/ui'
import { routerHook } from '@decky/api'
import { ReactElement } from 'react'
import ThemePlayer from '../components/themePlayer'
import {
  AudioLoaderCompatState,
  AudioLoaderCompatStateContextProvider
} from '../state/AudioLoaderCompatState'
import { diagnostics } from './diagnostics'

export const APP_PAGE_ROUTE = '/library/app/:appid'

/**
 * The plugin's only hook into Steam's UI. Uses Decky's route patch seam only:
 * ThemePlayer renders nothing, so it goes next to the page instead of inside it.
 * Patch `children.type`, never replace the element: other plugins read `children.props`.
 */
export default function patchLibraryApp(state: AudioLoaderCompatState) {
  return routerHook.addPatch(APP_PAGE_ROUTE, (props) => {
    try {
      afterPatch(
        props.children as ReactElement,
        'type',
        (_: unknown[], ret: ReactElement) => (
          <>
            {ret}
            <AudioLoaderCompatStateContextProvider
              AudioLoaderCompatStateClass={state}
            >
              <ThemePlayer />
            </AudioLoaderCompatStateContextProvider>
          </>
        )
      )
    } catch (e) {
      diagnostics.fail('gamePage', e)
    }
    return props
  })
}
