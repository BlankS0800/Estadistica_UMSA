import HccMemberCard from '../../molecules/cards/HccMemberCard'

const AuthoritiesHcfSection = ({ meta, teachers }) => (
  <section className="relative bg-[#f1f5f9] px-6 pb-24 pt-6 md:px-10 md:pb-40 md:pt-10">
    <svg
      className="pointer-events-none absolute right-0 top-10 h-[300px] w-[560px] opacity-[0.08]"
      viewBox="0 0 560 300"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 170 Q140 90 280 170 T560 170" stroke="#00447e" strokeWidth="2" />
      <path d="M0 196 Q140 116 280 196 T560 196" stroke="#00447e" strokeWidth="1.5" opacity="0.6" />
      <path d="M0 222 Q140 142 280 222 T560 222" stroke="#c2410c" strokeWidth="1.2" opacity="0.55" />
    </svg>

    <div className="mx-auto max-w-[1440px]">
      <div className="mb-20 text-center">
        <span className="text-base sm:text-base md:text-lg font-black uppercase tracking-[0.6em] text-[#c2410c]">
          {meta.subtitle}
        </span>
        <h2 className="mt-4 text-4xl font-black uppercase italic leading-none tracking-tighter text-slate-900 md:text-5xl">
          Honorable Consejo <br />
          <span className="text-[#00447e]">Facultativo (HCF)</span>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base font-medium italic leading-relaxed text-slate-500">
          {meta.description}
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex items-center justify-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#002a52] text-white shadow-xl">
            <meta.teacherIcon size={24} aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-black uppercase italic tracking-widest text-[#002a52]">
            {meta.teacherTitle}
          </h3>
        </div>

        {teachers.length === 0 ? (
          <div className="rounded-[2.5rem] border border-dashed border-slate-300 bg-white/60 p-12 text-center text-sm font-medium italic text-slate-400">
            No hay representantes docentes registrados para el Honorable Consejo Facultativo (HCF).
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {teachers.map((member, index) => (
              <HccMemberCard
                key={member.id ?? `${member.name}-${index}`}
                member={member}
                index={index}
                variant="teacher"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </section>
)

export default AuthoritiesHcfSection
