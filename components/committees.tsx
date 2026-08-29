'use client'

import { Shield, Landmark, Coins, Newspaper } from 'lucide-react'
import { useRegistration } from './registration'

const COMMITTEES = [
  { n: '01', Icon: Shield, name: 'DISEC', desc: 'Disarmament and International Security Committee' },
  { n: '02', Icon: Landmark, name: 'LOK SABHA', desc: 'The Lower House of the Parliament of India' },
  { n: '03', Icon: Coins, name: 'IFI', desc: 'International Financial Institutions' },
  { n: '04', Icon: Newspaper, name: 'PRESS CORPS', desc: 'Uncover. Inform. Influence.' },
]

export function Committees() {
  const { open } = useRegistration()

  return (
    <section
      id="committees"
      className="border-t border-[#9c752522] px-[8%] py-[110px] max-[600px]:px-[6%] max-[600px]:py-[75px]"
    >
      <div className="mx-auto mb-14 max-w-[650px] text-center">
        <p className="eyebrow mb-3.5">Choose your forum</p>
        <h2 className="m-0 font-serif text-[clamp(48px,6vw,80px)] font-medium leading-[.9]">
          Our <i className="not-italic text-gold">Committees</i>
        </h2>
        <p className="mt-3 text-xs text-[#858078]">
          Four rooms. Four mandates. One opportunity to make your voice count.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {COMMITTEES.map((c) => (
          <article
            key={c.name}
            className="relative flex min-h-[360px] flex-col justify-end border border-[#4a3921] p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#c19232]"
            style={{
              background:
                'radial-gradient(circle at 70% 25%,#b7812729,transparent 25%),linear-gradient(150deg,#20170a,#090908 65%)',
            }}
          >
            <span className="absolute left-6 top-6 text-[10px] tracking-[2px] text-[#c99a37]">
              {c.n}
            </span>
            <div className="absolute left-1/2 top-[92px] grid h-[74px] w-[74px] -translate-x-1/2 place-items-center rounded-full border border-[#a77b2b] text-gold">
              <c.Icon className="h-8 w-8" strokeWidth={1.3} aria-hidden />
            </div>
            <h3 className="m-0 font-serif text-[31px] font-semibold">{c.name}</h3>
            <p className="mb-4.5 mt-1.5 min-h-[45px] text-xs text-[#858178]">{c.desc}</p>
            <button
              type="button"
              onClick={() => open(c.name)}
              className="cursor-pointer border-0 bg-transparent p-0 text-left text-[9px] uppercase tracking-[1.3px] text-gold"
            >
              Explore →
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
