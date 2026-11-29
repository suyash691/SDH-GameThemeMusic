import {
  ButtonItem,
  ConfirmModal,
  PanelSection,
  PanelSectionRow,
  showModal
} from '@decky/ui'
import { toaster } from '@decky/api'
import { useEffect, useState } from 'react'
import { FaStethoscope } from 'react-icons/fa'

import useTranslations from '../../hooks/useTranslations'
import { diagnostics, useDiagnostic } from '../../lib/diagnostics'
import { getYtDlpVersion } from '../../actions/diagnostics'

/** Hook status row plus a modal with the full report for bug reports. */
export default function Diagnostics() {
  const t = useTranslations()
  const gamePage = useDiagnostic('gamePage')
  const [ytDlpVersion, setYtDlpVersion] = useState<string | null>(null)

  useEffect(() => {
    getYtDlpVersion()
      .then(setYtDlpVersion)
      .catch(() => setYtDlpVersion(null))
  }, [])

  const status = {
    pending: t('diagnosticsPending'),
    ok: t('diagnosticsOk'),
    failed: t('diagnosticsFailed')
  }[gamePage.status]

  const report = () =>
    diagnostics.report({ 'yt-dlp': ytDlpVersion ?? undefined })

  const copyReport = async () => {
    const text = report()
    console.info(text)
    try {
      await navigator.clipboard.writeText(text)
      toaster.toast({
        title: t('diagnosticsCopied'),
        body: t('diagnosticsCopiedDetails'),
        duration: 1500
      })
    } catch {
      toaster.toast({
        title: t('diagnosticsCopyFailed'),
        body: t('diagnosticsCopyFailedDetails'),
        duration: 3000
      })
    }
  }

  const showReport = () => {
    showModal(
      <ConfirmModal
        strTitle={t('diagnostics')}
        strDescription={
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.85em' }}>
            {report()}
          </pre>
        }
        strOKButtonText={t('diagnosticsCopy')}
        onOK={copyReport}
      />
    )
  }

  return (
    <PanelSection title={t('diagnostics')}>
      <PanelSectionRow>
        <ButtonItem
          layout="below"
          icon={<FaStethoscope />}
          label={t('gamePageHook')}
          description={`${status}${gamePage.detail ? ` – ${gamePage.detail}` : ''}`}
          onClick={showReport}
        >
          {t('diagnosticsShow')}
        </ButtonItem>
      </PanelSectionRow>
    </PanelSection>
  )
}
