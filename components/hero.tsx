'use client'

import { useRegistration } from './registration'

export function Hero() {
  const { open } = useRegistration()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 80% 45%,#8f661d3d,transparent 25%),radial-gradient(ellipse at 90% 20%,#d5a43b18,transparent 30%),linear-gradient(105deg,#050504 0%,#090806 45%,#1a1208 100%)',
        }}
        aria-hidden
      >
        <div
          className="absolute right-[5%] top-[15%] h-[70vh] w-[50vw] rounded-full border border-[#b8882c22]"
          style={{ boxShadow: '0 0 140px #b8882c18 inset, 0 0 120px #b8882c12' }}
        />
      </div>

      <div className="relative z-[2] ml-[8%] max-w-[690px] pt-14 pr-6 max-[600px]:mr-[7%]">
        <p className="eyebrow mb-3.5">Deliberate. Diplomate. Drive change.</p>
        <h1 className="m-0 font-serif text-[clamp(75px,12vw,155px)] font-medium leading-[.78] tracking-[-4px]">
          ARIS <i className="not-italic text-gold">MUN</i>
        </h1>
        <h2 className="mb-3.5 mt-8 font-serif text-[23px] font-medium tracking-[2px] max-[600px]:text-lg">
          WHERE IDEAS LEAD. <span className="text-gold">LEADERS EMERGE.</span>
        </h2>
        <p className="max-w-[530px] text-[13px] text-[#9d988e]">
          A premium Model United Nations experience for ambitious young minds to debate global
          issues, negotiate solutions and create meaningful impact.
        </p>
        <div className="mt-7 flex gap-3 max-[600px]:flex-col">
          <button
            type="button"
            onClick={() => open()}
            className="inline-flex cursor-pointer items-center justify-center gap-4 bg-gold-gradient px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#080706] transition-transform hover:-translate-y-0.5"
          >
            Register as Delegate <b>→</b>
          </button>
          <a
            href="#committees"
            className="inline-flex cursor-pointer items-center justify-center gap-4 border border-gold-deep px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5"
          >
            View Committees
          </a>
        </div>
      </div>

      <div className="absolute bottom-7 left-[8%] text-[8px] tracking-[2px] text-[#77736b]">
        —&nbsp; SCROLL TO EXPLORE
      </div>
    </section>
  )
}
