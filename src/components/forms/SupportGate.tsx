'use client'

import { useState, useEffect, useRef } from 'react'

// Obfuscated segments decoded only at runtime after human verification
// so static HTML scrapers cannot harvest the raw Google Form URL.
const FORM_PARTS_B64 = [
  'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vZm9ybXMvZC9lLw==',
  'MUZBSXBRTFNmYi1IRjlLV3A3T2U0VWNiVTUtVEZ2NjhjcnFkb3VDdER0UWxNZHRrQlhfbnl5QQ==',
  'L3ZpZXdmb3JtP2VtYmVkZGVkPXRydWU=',
]

function decodeFormUrl(): string {
  try {
    return FORM_PARTS_B64.map((part) => atob(part)).join('')
  } catch {
    return ''
  }
}

export function SupportGate() {
  const [challengeA, setChallengeA] = useState(0)
  const [challengeB, setChallengeB] = useState(0)
  const [answer, setAnswer] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [unlockedUrl, setUnlockedUrl] = useState<string | null>(null)
  const mountTimeRef = useRef<number>(Date.now())

  const regenerateChallenge = () => {
    setChallengeA(Math.floor(Math.random() * 8) + 2)
    setChallengeB(Math.floor(Math.random() * 8) + 2)
    setAnswer('')
  }

  useEffect(() => {
    mountTimeRef.current = Date.now()
    regenerateChallenge()
  }, [])

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // 1. Honeypot check: bots auto-fill hidden fields
    if (honeypot.trim().length > 0) {
      setError('Automated submission blocked.')
      return
    }

    // 2. Timing check: reject instant (< 1.5s) automated form submissions
    if (Date.now() - mountTimeRef.current < 1500) {
      setError('Please wait a moment and try again.')
      return
    }

    // 3. Cooldown check via localStorage (prevents rapid scripted unlocks)
    try {
      const lastUnlock = Number(localStorage.getItem('afot_support_unlock_ts') || '0')
      if (lastUnlock && Date.now() - lastUnlock < 15000 && !unlockedUrl) {
        setError('Too many requests. Please wait a few seconds before trying again.')
        return
      }
    } catch {
      // Ignore storage access errors in private browsing
    }

    // 4. Arithmetic human check
    const parsed = parseInt(answer.trim(), 10)
    if (Number.isNaN(parsed) || parsed !== challengeA + challengeB) {
      setError('Incorrect verification answer. Please try again.')
      regenerateChallenge()
      return
    }

    const url = decodeFormUrl()
    if (!url) {
      setError('Unable to load support form. Please use our email support instead.')
      return
    }

    try {
      localStorage.setItem('afot_support_unlock_ts', String(Date.now()))
    } catch {
      // Ignore
    }

    setUnlockedUrl(url)
  }

  if (unlockedUrl) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-sm text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Verified session — Support Ticket Form unlocked
          </div>
          <button
            type="button"
            onClick={() => {
              setUnlockedUrl(null)
              regenerateChallenge()
            }}
            className="text-xs text-gray-400 hover:text-white underline transition-colors"
          >
            Lock Form
          </button>
        </div>

        <div className="rounded-xl overflow-hidden bg-white border border-white/10">
          <iframe
            src={unlockedUrl}
            title="AFOT & Zero-Channel Support Form"
            className="w-full min-h-[760px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          >
            Loading support form…
          </iframe>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleUnlock} className="space-y-6">
      <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-sm text-gray-300 leading-relaxed">
        To protect our support queue from automated spam bots and fake submissions, please complete this quick verification step to open the support ticket form.
      </div>

      {/* Honeypot field — hidden from humans, traps automated bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="support-company-url">Leave this field empty</label>
        <input
          id="support-company-url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="human-check" className="block text-sm font-medium text-gray-300 mb-2">
          Security Check: What is <span className="text-white font-semibold">{challengeA} + {challengeB}</span>?
        </label>
        <div className="flex gap-3">
          <input
            id="human-check"
            type="number"
            inputMode="numeric"
            required
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter sum"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
          <button
            type="button"
            onClick={regenerateChallenge}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-sm transition-colors whitespace-nowrap"
          >
            New Question
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-xl bg-neon-purple hover:bg-neon-purple-light text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25"
      >
        Verify &amp; Open Support Form
      </button>
    </form>
  )
}
