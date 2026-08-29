const STATS = [
  { value: '500+', label: 'Delegates' },
  { value: '20+', label: 'Institutions' },
  { value: '4', label: 'Committees' },
  { value: '1', label: 'Unforgettable Experience' },
]

export function Stats() {
  return (
    <div className="mx-[8%] grid grid-cols-4 border border-[#4b3921] bg-card max-[900px]:grid-cols-2 max-[600px]:mx-[6%]">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`px-2.5 py-[30px] text-center max-[900px]:border-b max-[900px]:border-[#3c3020] ${
            i < STATS.length - 1 ? 'border-r border-[#3c3020]' : ''
          }`}
        >
          <b className="block font-serif text-[46px] font-semibold leading-none text-gold max-[600px]:text-[38px]">
            {s.value}
          </b>
          <small className="text-[8px] tracking-[1.5px] uppercase text-[#858078]">
            {s.label}
          </small>
        </div>
      ))}
    </div>
  )
}
