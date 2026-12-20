import { useEffect, useState } from 'react'
import { Download, Share, SquarePlus, MoreVertical } from 'lucide-react'
import Modal from './ui/Modal'
import { LogoMark } from './ui/Logo'
import { canPrompt, isIOS, isStandalone, promptInstall, subscribe } from '../lib/pwa'

/** "Install app" button. Uses the browser's install prompt when available, otherwise shows steps. */
export default function InstallApp({ className = '', full = false }) {
  const [, force] = useState(0)
  const [help, setHelp] = useState(false)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    setInstalled(isStandalone())
    return subscribe(() => force((n) => n + 1))
  }, [])

  if (installed) return null

  const onClick = async () => {
    if (canPrompt()) {
      const ok = await promptInstall()
      if (ok) setInstalled(true)
    } else setHelp(true)
  }

  const ios = typeof window !== 'undefined' && isIOS()

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-white/[0.03] text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.07] ${
          full ? 'h-12 w-full px-6' : 'h-9 px-4'
        } ${className}`}
      >
        <Download className="h-4 w-4" />
        Install app
      </button>

      <Modal open={help} onClose={() => setHelp(false)} labelledBy="install-title">
        <div className="p-6 sm:p-9">
          <LogoMark className="h-14 w-14" />
          <h3 id="install-title" className="mt-5 pr-10 text-2xl font-semibold tracking-[-0.03em] text-white">
            Install the ONEZYRA app
          </h3>
          <p className="mt-2 text-[15px] text-soft">Free, takes 5 seconds, and opens full-screen from your home screen.</p>

          <ol className="mt-7 space-y-4 text-[15px] text-soft">
            {(ios
              ? [
                  [Share, 'Tap the Share button in Safari'],
                  [SquarePlus, 'Choose "Add to Home Screen"'],
                  [Download, 'Tap "Add". ONEZYRA is now on your home screen'],
                ]
              : [
                  [MoreVertical, 'Tap the ⋮ menu in Chrome'],
                  [SquarePlus, 'Choose "Install app" or "Add to Home screen"'],
                  [Download, 'Tap "Install". ONEZYRA is now on your home screen'],
                ]
            ).map(([Icon, t], i) => (
              <li key={t} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.04]">
                  <Icon className="h-[18px] w-[18px] text-violet-200" />
                </span>
                <span>
                  <span className="mr-2 font-mono text-xs text-violet-300">0{i + 1}</span>
                  {t}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Modal>
    </>
  )
}
