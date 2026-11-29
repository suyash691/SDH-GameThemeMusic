import { useEffect, useState } from 'react'
import { version as pluginVersion } from '@decky/pkg'

export type CheckName = 'gamePage'
export type CheckStatus = 'pending' | 'ok' | 'failed'

export interface CheckEntry {
  status: CheckStatus
  /** Last app id seen, or the error message. */
  detail?: string
  at?: number
}

/** Health of each place the plugin hooks into Steam, shown in the Quick Access panel. */
class Diagnostics {
  private checks: Record<CheckName, CheckEntry> = {
    gamePage: { status: 'pending' }
  }

  /** Fires 'update' when a check changes. */
  public readonly eventBus = new EventTarget()

  ok(name: CheckName, detail?: string) {
    this.set(name, { status: 'ok', detail, at: Date.now() })
  }

  fail(name: CheckName, error: unknown) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`GameThemeMusic: ${name} failed`, error)
    this.set(name, { status: 'failed', detail, at: Date.now() })
  }

  get(name: CheckName): CheckEntry {
    return this.checks[name]
  }

  /** Multi-line text for bug reports. */
  report(extra: Record<string, string | undefined> = {}): string {
    const steamBuild = (window as unknown as { CLSTAMP?: string }).CLSTAMP
    const lines = [
      `Game Theme Music ${pluginVersion}`,
      `Steam build: ${steamBuild ?? 'unknown'}`,
      `React: ${window.SP_REACT?.version ?? 'unknown'}`,
      ...Object.entries(extra).map(
        ([key, value]) => `${key}: ${value ?? 'unknown'}`
      ),
      ...(Object.keys(this.checks) as CheckName[]).map((name) => {
        const check = this.checks[name]
        return `${name}: ${check.status}${check.detail ? ` (${check.detail})` : ''}`
      })
    ]
    return lines.join('\n')
  }

  private set(name: CheckName, entry: CheckEntry) {
    this.checks[name] = entry
    this.eventBus.dispatchEvent(new Event('update'))
  }
}

export const diagnostics = new Diagnostics()

/** Re-renders the caller whenever the named check changes. */
export function useDiagnostic(name: CheckName): CheckEntry {
  const [entry, setEntry] = useState(diagnostics.get(name))
  useEffect(() => {
    const onUpdate = () => setEntry(diagnostics.get(name))
    diagnostics.eventBus.addEventListener('update', onUpdate)
    return () => diagnostics.eventBus.removeEventListener('update', onUpdate)
  }, [name])
  return entry
}
