const FEATURES = [
  { n: '01', title: 'Build Leaders', body: 'Challenge yourself to think, negotiate and lead.' },
  {
    n: '02',
    title: 'Global Perspective',
    body: 'Understand issues beyond borders and headlines.',
  },
  { n: '03', title: 'Create Impact', body: 'Turn ideas into resolutions and action.' },
]

export function About() {
  return (
    <section
      id="about"
      className="border-t border-[#9c752522] px-[8%] py-[110px] max-[600px]:px-[6%] max-[600px]:py-[75px]"
    >
      <div className="grid grid-cols-2 gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <div>
          <p className="eyebrow mb-3.5">The ARIS MUN Experience</p>
          <h2 className="m-0 font-serif text-[clamp(48px,6vw,80px)] font-medium leading-[.9]">
            More than a<br />
            <i className="not-italic text-gold">conference.</i>
          </h2>
        </div>
        <div className="max-w-[580px] text-[#9b968d]">
          <p>
            ARIS MUN brings together students who want more than a certificate. It is a
            high-energy diplomatic simulation built around research, negotiation, public speaking
            and leadership.
          </p>
          <p>
            Walk into committee with a country, an agenda and a voice. Leave with sharper skills,
            new perspectives and connections that last beyond the conference.
          </p>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-3 border-t border-[#332e25] max-[600px]:grid-cols-1">
        {FEATURES.map((f, i) => (
          <article
            key={f.n}
            className={`p-[30px] max-[600px]:border-b max-[600px]:border-[#332e25] ${
              i < FEATURES.length - 1 ? 'border-r border-[#332e25] max-[600px]:border-r-0' : ''
            }`}
          >
            <b className="text-[10px] tracking-[2px] text-[#c99a37]">{f.n}</b>
            <h3 className="mb-1 mt-3.5 font-serif text-[28px] font-semibold">{f.title}</h3>
            <p className="m-0 text-xs text-[#858178]">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
