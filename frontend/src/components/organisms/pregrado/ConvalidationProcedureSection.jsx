function ConvalidationProcedureSection({ section, visuals }) {
  const ProcessIcon = visuals?.processIcon

  return (
    <section className="relative overflow-hidden rounded-[4rem] border border-slate-200 bg-white p-10 shadow-xl md:p-16">
      <div className="absolute right-0 top-0 p-10 opacity-[0.03]">
        <section.icon size={250} className="text-[#001d3d]" />
      </div>
      <svg className="pointer-events-none absolute right-0 top-0 h-[260px] w-[560px] opacity-[0.12]" viewBox="0 0 560 260" fill="none" aria-hidden="true">
        <path d="M0 128 Q140 42 280 128 T560 128" stroke="#00447e" strokeWidth="2.1" />
        <path d="M0 158 Q140 72 280 158 T560 158" stroke="#ea580c" strokeWidth="1.3" opacity="0.72" />
      </svg>

      <div className="relative z-10 flex flex-col gap-16 md:flex-row">
        <div className="md:w-1/3">
          <div className="mb-3 flex items-center gap-2.5">
            {ProcessIcon && <ProcessIcon size={15} className="shrink-0 text-[#ea580c]" aria-hidden="true" />}
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#ea580c]">{section.tag}</span>
          </div>
          <h3 className="mb-5 text-2xl font-black uppercase leading-tight tracking-tighter text-[#001d3d] sm:text-3xl">
            {section.title[0]} <br />
            <span className="font-serif text-xl italic lowercase text-slate-400 sm:text-2xl">{section.title[1]}</span>
          </h3>
          <p className="mb-8 border-l-4 border-[#ea580c] pl-4 text-sm font-medium italic leading-relaxed text-slate-500 md:text-base">{section.description}</p>
        </div>

        <div className="md:w-2/3">
          <h4 className="mb-6 border-b border-slate-100 pb-4 text-base md:text-xl font-black uppercase tracking-wide text-[#001d3d]">Requisitos para trámite manual</h4>
          <div className="grid gap-6 sm:grid-cols-2">
            {section.requirements.map((requirement, index) => (
              <div key={requirement} className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-[#f8fafc] p-5 transition-colors hover:border-blue-200">
                <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#001d3d] text-xs font-black text-white transition-colors group-hover:bg-[#ea580c]">{index + 1}</div>
                <span className="text-sm md:text-base font-semibold leading-relaxed text-slate-700">{requirement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConvalidationProcedureSection
