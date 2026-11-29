import {
  ButtonItem,
  Navigation,
  PanelSection,
  PanelSectionRow
} from '@decky/ui'
import { FaMusic } from 'react-icons/fa'

import useTranslations from '../../hooks/useTranslations'
import { useAudioLoaderCompatState } from '../../state/AudioLoaderCompatState'

/** "Change music for <game>" button; replaces the former context-menu patch. */
export default function CurrentGame() {
  const t = useTranslations()
  const { currentAppId, gamesRunning } = useAudioLoaderCompatState()

  // Open game page first, else the most recently launched game.
  const appId = currentAppId ?? gamesRunning[gamesRunning.length - 1] ?? null
  const appName =
    appId === null
      ? undefined
      : appStore
          .GetAppOverviewByAppID(appId)
          ?.display_name?.replace(/(™|®|©)/g, '')

  return (
    <PanelSection title={t('currentGame')}>
      <PanelSectionRow>
        <ButtonItem
          layout="below"
          icon={<FaMusic />}
          disabled={appId === null}
          description={appId === null ? t('openGamePageHint') : undefined}
          onClick={() => {
            Navigation.Navigate(`/gamethememusic/${appId}`)
            // After Navigate: @decky/ui notes a Big Picture race otherwise.
            Navigation.CloseSideMenus()
          }}
        >
          {appId === null
            ? t('changeThemeMusic')
            : t('changeMusicFor', { game: appName ?? String(appId) })}
        </ButtonItem>
      </PanelSectionRow>
    </PanelSection>
  )
}
