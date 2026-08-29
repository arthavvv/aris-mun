'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

const COMMITTEES = ['DISEC', 'LOK SABHA', 'IFI', 'PRESS CORPS'] as const

type RegistrationContextValue = {
  open: (committee?: string) => void
}

const RegistrationContext = createContext<RegistrationContextValue | null>(null)

export function useRegistration() {
  const ctx = useContext(RegistrationContext)
  if (!ctx) {
    throw new Error('useRegistration must be used within RegistrationProvider')
  }
  return ctx
}

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [committee, setCommittee] = useState('')
  const [note, setNote] = useState('')

  const open = useCallback((preselect?: string) => {
    setCommittee(preselect ?? '')
    setNote('')
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setNote(
      'Registration UI is ready — connect this form to the ARIS MUN production API and Razorpay checkout.',
    )
  }

  return (
    <RegistrationContext.Provider value={{ open }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center"
          role="dialog"
          aria-modal="true"
          aria-label="ARIS MUN registration"
        >
          <button
            type="button"
            aria-label="Close registration"
            onClick={close}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <div className="relative z-10 w-[min(510px,92vw)] border border-gold-deep bg-card p-8 shadow-[0_30px_100px_#000] sm:p-10">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-2 cursor-pointer border-0 bg-transparent text-3xl leading-none text-muted-foreground transition-colors hover:text-gold"
            >
              &times;
            </button>
            <p className="eyebrow">ARIS MUN 2026</p>
            <h2 className="mt-3 mb-6 font-serif text-5xl font-medium leading-none">
              Secure your <i className="not-italic text-gold">seat.</i>
            </h2>
            <form onSubmit={onSubmit} className="grid gap-3.5">
              <Field label="Full Name">
                <input
                  name="name"
                  required
                  placeholder="Your full name"
                  className="input"
                />
              </Field>
              <Field label="Email">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="input"
                />
              </Field>
              <Field label="Institution">
                <input
                  name="institution"
                  required
                  placeholder="School / College"
                  className="input"
                />
              </Field>
              <Field label="Committee">
                <select
                  name="committee"
                  required
                  value={committee}
                  onChange={(e) => setCommittee(e.target.value)}
                  className="input"
                >
                  <option value="">Select committee</option>
                  {COMMITTEES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <button
                type="submit"
                className="mt-2 flex cursor-pointer items-center justify-center gap-4 bg-gold-gradient px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#080706] transition-transform hover:-translate-y-0.5"
              >
                Continue to Payment &rarr;
              </button>
              {note && (
                <p className="text-center text-[10px] text-gold">{note}</p>
              )}
            </form>
          </div>
          <style jsx>{`
            .input {
              display: block;
              width: 100%;
              margin-top: 6px;
              padding: 12px;
              background: var(--input);
              border: 1px solid #342e25;
              color: #eee;
              font-size: 13px;
              font-family: var(--font-inter), sans-serif;
            }
            .input:focus {
              outline: none;
              border-color: var(--ring);
            }
          `}</style>
        </div>
      )}
    </RegistrationContext.Provider>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="text-[9px] uppercase tracking-wider text-muted-foreground">
      {label}
      {children}
    </label>
  )
}
