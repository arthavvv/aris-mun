'use client'

import { useRegistration } from './registration'

export function CTA() {
  const { open } = useRegistration()

  return (
    <section
      id="register"
      className="flex items-center justify-between gap-8 border-y border-[#72531e] px-[8%] py-20 max-[900px]:flex-col max-[900px]:items-start max-[600px]:px-[6%] max-[600px]:py-[65px]"
      style={{ background: 'radial-gradient(circle,#b27f2820,transparent 55%),#0c0a07' }}
    >
      <div>
        <p className="eyebrow mb-3.5">Your seat awaits</p>
        <h2 className="m-0 font-serif text-[clamp(48px,6vw,80px)] font-medium leading-[.9]">
          Be part of something <i className="not-italic text-gold">bigger.</i>
        </h2>
        <p className="mt-3 text-[#969087]">Registrations are open. Take the floor.</p>
      </div>
      <button
        type="button"
        onClick={() => open()}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-4 bg-gold-gradient px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#080706] transition-transform hover:-translate-y-0.5"
      >
        Register Now →
      </button>
    </section>
  )
}
