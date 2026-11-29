import { callable } from '@decky/api'

/** Version string of the yt-dlp binary the backend will run, or null. */
export const getYtDlpVersion = callable<[], string | null>('get_ytdlp_version')
