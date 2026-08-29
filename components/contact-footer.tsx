import { Logo } from './logo'

export function Contact() {
  return (
    <section
      id="contact"
      className="flex items-start justify-between border-t border-[#9c752522] px-[8%] py-[110px] max-[900px]:flex-col max-[900px]:gap-8 max-[600px]:px-[6%] max-[600px]:py-[75px]"
    >
      <div>
        <p className="eyebrow mb-3.5">Get in touch</p>
        <h2 className="m-0 font-serif text-[clamp(48px,6vw,80px)] font-medium leading-[.9]">
          Let&apos;s <i className="not-italic text-gold">connect.</i>
        </h2>
      </div>
      <div className="flex flex-col gap-3 text-right max-[900px]:text-left">
        <a
          href="mailto:aris.mun@example.com"
          className="font-serif text-2xl text-[#bdb5a6] transition-colors hover:text-gold"
        >
          aris.mun@example.com
        </a>
        <a
          href="tel:+919876543210"
          className="font-serif text-2xl text-[#bdb5a6] transition-colors hover:text-gold"
        >
          +91 98765 43210
        </a>
        <span className="font-serif text-2xl text-[#bdb5a6]">Hyderabad, India</span>
      </div>
    </section>
  )
}

const FOOT_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#committees', label: 'Committees' },
  { href: '#register', label: 'Registration' },
  { href: '#contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="grid grid-cols-[2fr_1fr_1fr] gap-8 border-t border-[#29251e] px-[8%] pb-5 pt-[50px] max-[600px]:grid-cols-1 max-[600px]:px-[6%]">
      <div>
        <Logo />
        <p className="mt-2 text-[10px] text-[#67635c]">Where ideas lead. Leaders emerge.</p>
      </div>

      <div className="grid gap-2">
        {FOOT_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-[10px] uppercase tracking-wide text-[#88837a] transition-colors hover:text-gold"
          >
            {l.label}
          </a>
        ))}
      </div>

      <div className="flex justify-end gap-2.5 max-[600px]:justify-start">
        {[
          { label: 'IG', href: '#' },
          { label: 'LI', href: '#' },
          { label: '✉', href: 'mailto:aris.mun@example.com' },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="grid h-[34px] w-[34px] place-items-center border border-[#46371f] text-[9px] text-[#c59a3b] transition-colors hover:border-gold hover:text-gold"
          >
            {s.label}
          </a>
        ))}
      </div>

      <small className="col-span-full border-t border-[#24211c] pt-4 text-center text-[10px] text-[#67635c]">
        © 2026 ARIS MUN. All rights reserved.
      </small>
    </footer>
  )
}
