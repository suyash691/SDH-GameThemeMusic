import { definePlugin, staticClasses } from '@decky/ui'
import { routerHook } from '@decky/api'

import { GiMusicalNotes } from 'react-icons/gi'

import Settings from './components/settings'
import patchLibraryApp, { APP_PAGE_ROUTE } from './lib/patchLibraryApp'
import ChangeTheme from './components/changeTheme'
import {
  AudioLoaderCompatState,
  AudioLoaderCompatStateContextProvider
} from './state/AudioLoaderCompatState'

import { name } from '@decky/manifest'

export default definePlugin(() => {
  const state: AudioLoaderCompatState = new AudioLoaderCompatState()
  const libraryPatch = patchLibraryApp(state)

  routerHook.addRoute(
    '/gamethememusic/:appid',
    () => (
      <AudioLoaderCompatStateContextProvider
        AudioLoaderCompatStateClass={state}
      >
        <ChangeTheme />
      </AudioLoaderCompatStateContextProvider>
    ),
    {
      exact: true
    }
  )

  const AppStateRegistrar =
    SteamClient.GameSessions.RegisterForAppLifetimeNotifications(
      (update: AppState) => {
        const { gamesRunning } = state.getPublicState()
        const setGamesRunning = state.setGamesRunning.bind(state)

        if (update.bRunning) {
          setGamesRunning([...gamesRunning, update.unAppID])
        } else {
          const filteredGames = gamesRunning.filter(
            (e: number) => e !== update.unAppID
          )
          setGamesRunning(filteredGames)
        }
      }
    )

  return {
    title: <div className={staticClasses.Title}>{name}</div>,
    icon: <GiMusicalNotes />,
    content: (
      <AudioLoaderCompatStateContextProvider
        AudioLoaderCompatStateClass={state}
      >
        <Settings />
      </AudioLoaderCompatStateContextProvider>
    ),
    onDismount() {
      AppStateRegistrar.unregister()
      routerHook.removePatch(APP_PAGE_ROUTE, libraryPatch)
      routerHook.removeRoute('/gamethememusic/:appid')
    }
  }
})
