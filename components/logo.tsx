import { Globe } from 'lucide-react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-2 whitespace-nowrap font-serif text-[27px] tracking-wide text-gold ${className}`}
    >
      <Globe className="h-6 w-6" strokeWidth={1.4} aria-hidden />
      <span>
        ARIS <b className="font-semibold">MUN</b>
      </span>
    </a>
  )
}
