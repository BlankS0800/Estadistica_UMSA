import { Download, ExternalLink, FileText } from 'lucide-react'
import PregradoSectionHeader from '../../molecules/pregrado/PregradoSectionHeader'

const isPdfUrl = (url) => {
  if (!url || typeof url !== 'string') return false
  return /\.pdf(\?|$)/i.test(url.trim())
}

const getExtension = (url, mime) => {
  const fromUrl = url.split('?')[0].match(/\.(png|jpe?g|webp|gif|pdf)$/i)
  if (fromUrl) return fromUrl[0].toLowerCase()
  if (mime?.includes('pdf')) return '.pdf'
  if (mime?.includes('png')) return '.png'
  if (mime?.includes('webp')) return '.webp'
  return '.jpg'
}

function AcademicCalendarSection({ calendarMeta }) {
  const fileUrl = calendarMeta?.fileUrl?.trim() || ''
  const hasFile = Boolean(fileUrl)
  const isPdf = isPdfUrl(fileUrl)

  const handleDownload = async () => {
    if (!hasFile) return
    try {
      const response = await fetch(fileUrl)
      if (!response.ok) throw new Error('No se pudo descargar')
      const blob = await response.blob()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `calendario-academico${getExtension(fileUrl, blob.type)}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(link.href)
    } catch {
      window.open(fileUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section id="calendario-academico" className="mx-auto max-w-[1536px] scroll-mt-32 px-4 md:px-12">
      <PregradoSectionHeader
        tag={calendarMeta.tag}
        title={calendarMeta.title}
        sub={calendarMeta.sub}
      />

      <div className="rounded-[3rem] border border-slate-200 bg-white p-6 shadow-xl md:p-10">
        {hasFile ? (
          <>
            {isPdf ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <iframe
                  src={fileUrl}
                  title={calendarMeta.title || 'Calendario Académico'}
                  className="h-[75vh] min-h-[520px] w-full"
                />
              </div>
            ) : (
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl border border-slate-100"
              >
                <img
                  src={fileUrl}
                  alt={calendarMeta.fileAlt || calendarMeta.title}
                  className="h-auto w-full"
                  loading="lazy"
                />
              </a>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-3 rounded-xl bg-[#001d3d] px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg transition-all hover:bg-[#ea580c] sm:text-base md:text-lg"
              >
                <Download size={20} aria-hidden="true" /> {calendarMeta.downloadLabel || 'Descargar calendario'}
              </button>

              {isPdf && (
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 text-xs font-black uppercase tracking-widest text-[#001d3d] transition-all hover:border-[#001d3d] hover:bg-white sm:text-sm"
                >
                  <ExternalLink size={16} aria-hidden="true" /> Abrir en nueva pestaña
                </a>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 p-16 text-center">
            <FileText size={48} className="text-slate-300" aria-hidden="true" />
            <p className="text-lg font-black uppercase tracking-widest text-slate-400">
              {calendarMeta.emptyText || 'El calendario académico aún no ha sido publicado.'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default AcademicCalendarSection
