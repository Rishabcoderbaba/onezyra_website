import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useAuth } from '../lib/auth'

export default function Toast() {
  const { toast, setToast } = useAuth()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 6000)
    return () => clearTimeout(t)
  }, [toast, setToast])
  const Icon = toast?.tone === 'success' ? CheckCircle2 : toast?.tone === 'error' ? AlertCircle : Info
  const color = toast?.tone === 'success' ? 'text-emerald-300' : toast?.tone === 'error' ? 'text-rose-300' : 'text-violet-300'
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[80] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border border-line-strong bg-surface/95 px-4 py-3.5 text-sm text-white shadow-2xl backdrop-blur"
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} />
            <span className="flex-1 leading-relaxed">{toast.message}</span>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss" className="text-muted hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
