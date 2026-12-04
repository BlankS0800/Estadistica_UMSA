import { Users } from 'lucide-react'
import StudentsCenterSectionHeader from '../../molecules/students/StudentsCenterSectionHeader'

const getInitials = (name = '') =>
  name
    .replace(/^(Univ\.|Lic\.|Ing\.|M\.Sc\.|Ph\.D\.)\s*/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'SC'

function StudentsScientificMembersSection({ meta, members = [] }) {
  return (
    <section className="relative bg-[#f1f5f9] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-[1536px]">
        <StudentsCenterSectionHeader
          tag={meta?.eyebrow || 'Equipo Científico'}
          title={meta?.title || 'Miembros de la Sociedad Científica'}
          sub={
            meta?.description ||
            'Estudiantes e investigadores que integran actualmente la Sociedad Científica de Estudiantes de Estadística.'
          }
          center
        />

        {members.length === 0 ? (
          <div className="mx-auto mt-14 max-w-2xl rounded-[2.5rem] border border-dashed border-slate-300 bg-white/80 p-12 text-center shadow-sm">
            <Users size={40} className="mx-auto mb-4 text-slate-300" aria-hidden="true" />
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400">
              Aún no se han registrado miembros de la Sociedad Científica.
            </p>
          </div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, index) => (
              <article
                key={member.id ?? `${member.nombre}-${index}`}
                className="group flex items-center gap-5 rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ea580c] hover:shadow-xl"
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-[1.25rem] bg-[#001d3d] text-sm font-black tracking-wider text-white shadow-md transition-colors duration-300 group-hover:bg-[#ea580c]">
                  {getInitials(member.nombre)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#ea580c]">
                    {member.cargo}
                  </p>
                  <h3 className="text-base font-black uppercase leading-tight tracking-tight text-[#001d3d]">
                    {member.nombre}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default StudentsScientificMembersSection
