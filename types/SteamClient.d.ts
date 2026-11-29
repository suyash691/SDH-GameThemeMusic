// https://github.com/hulkrelax/deckfaqs/blob/0dbc26ebd19f4b6e1bc06e5b4c940b1ba77fed22/src/SteamClient.d.ts

// SteamClient and appStore come typed from @decky/ui; only what it lacks is declared here.

type AppState = {
  unAppID: number
  nInstanceID: number
  bRunning: boolean
}

type RegisteredEvent = {
  unregister(): void
}

type Shortcut = {
  appid: number
  data: {
    bIsApplication: true
    strAppName: string
    strSortAs: string
    strExePath: string
    strShortcutPath: string
    strArguments: string
    strIconPath: string
  }
}

type App = {
  nAppID: number
  strAppName: string
  strSortAs: string
  rtLastPlayed: number
  strUsedSize: string
  strDLCSize: string
  strWorkshopSize: string
  strStagedSize: string
}

type InstallFolder = {
  nFolderIndex: number
  strFolderPath: string
  strUserLabel: string
  strDriveName: string
  strCapacity: string
  strFreeSpace: string
  strUsedSize: string
  strDLCSize: string
  strWorkshopSize: string
  strStagedSize: string
  bIsDefaultFolder: boolean
  bIsMounted: boolean
  bIsFixed: boolean
  vecApps: App[]
}
