import { Globe2, Sparkles, Users, Megaphone, Award, Zap } from 'lucide-react'

const BENEFITS = [
  {
    Icon: Globe2,
    title: 'Real-World Exposure',
    body: 'Engage with global issues through practical diplomacy.',
  },
  {
    Icon: Sparkles,
    title: 'Develop Skills',
    body: 'Strengthen research, negotiation and public speaking.',
  },
  { Icon: Users, title: 'Network', body: 'Meet future leaders and build lasting connections.' },
  {
    Icon: Megaphone,
    title: 'Voice Your Ideas',
    body: 'Speak, debate and join meaningful conversations.',
  },
  {
    Icon: Award,
    title: 'Recognition',
    body: 'Compete for awards that celebrate exceptional diplomacy.',
  },
  { Icon: Zap, title: 'Create Change', body: 'Be the change you want to see in the world.' },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#9c752522] px-[8%] py-[110px] max-[600px]:px-[6%] max-[600px]:py-[75px]"
    >
      <div className="mx-auto mb-14 max-w-[650px] text-center">
        <p className="eyebrow mb-3.5">Why ARIS MUN?</p>
        <h2 className="m-0 font-serif text-[clamp(48px,6vw,80px)] font-medium leading-[.9]">
          Make your voice <i className="not-italic text-gold">matter.</i>
        </h2>
      </div>

      <div className="grid grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {BENEFITS.map((b, i) => (
          <article
            key={b.title}
            className={`min-h-[175px] border-t border-[#302c24] p-[30px] ${
              (i + 1) % 3 === 0 ? '' : 'border-r border-[#302c24] max-[900px]:border-r-0'
            }`}
          >
            <b className="text-gold">
              <b.Icon className="h-7 w-7" strokeWidth={1.4} aria-hidden />
            </b>
            <h3 className="mb-1 mt-3.5 font-serif text-[25px] font-semibold">{b.title}</h3>
            <p className="m-0 text-xs text-[#858178]">{b.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
