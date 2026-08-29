'use client'

import { useState } from 'react'
import { useRegistration } from './registration'
import { Logo } from './logo'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#committees', label: 'Committees' },
  { href: '#experience', label: 'Experience' },
  { href: '#register', label: 'Registration' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { open: openRegister } = useRegistration()

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-[76px] items-center gap-7 border-b border-[#8c682726] bg-[#070706dc] px-[6%] backdrop-blur-lg">
      <Logo />

      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="ml-auto hidden text-2xl text-gold max-[900px]:block"
      >
        ☰
      </button>

      <nav
        className={`ml-auto flex gap-7 max-[900px]:absolute max-[900px]:inset-x-0 max-[900px]:top-[76px] max-[900px]:ml-0 max-[900px]:flex-col max-[900px]:gap-4 max-[900px]:border-b max-[900px]:border-[#382c1d] max-[900px]:bg-[#080806] max-[900px]:px-[6%] max-[900px]:py-5 ${
          open ? 'max-[900px]:flex' : 'max-[900px]:hidden'
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="text-[10px] uppercase tracking-[1.5px] text-[#aaa49a] transition-colors hover:text-gold"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => openRegister()}
        className="inline-flex cursor-pointer items-center justify-center border border-gold-deep px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 max-[900px]:hidden"
      >
        Register Now
      </button>
    </header>
  )
}
