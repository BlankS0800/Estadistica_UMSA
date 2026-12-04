import { useEffect, useMemo, useState } from 'react'
import { convenioService } from '../services/convenio.service'
import { uploadService } from '../services/upload.service'

export const ALLOWED_SECTORS = [
  'Sector Publico',
  'Salud y Bienestar',
  'Org. Internacionales',
  'Consultoria',
]

const DEFAULT_CONVENIO_LINK = 'https://drive.google.com/'

const emptyForm = {
  titulo: '',
  descripcion: '',
  sector: 'Sector Publico',
  link: DEFAULT_CONVENIO_LINK,
  imagen: '',
}

export default function ConvenioCrud() {
  const [records, setRecords] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [selectedSectorFilter, setSelectedSectorFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let isMounted = true
    convenioService
      .findAll()
      .then((data) => {
        if (!isMounted) return
        setRecords(data)
        setError('')
      })
      .catch((requestError) => isMounted && setError(requestError.message))
      .finally(() => isMounted && setLoading(false))

    return () => {
      isMounted = false
    }
  }, [])

  const resetForm = (clearMessage = true) => {
    setForm(emptyForm)
    setEditingId(null)
    if (clearMessage) setMessage('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      const payload = {
        titulo: form.titulo.trim(),
        descripcion: form.descripcion.trim(),
        sector: form.sector,
        link: form.link?.trim() || DEFAULT_CONVENIO_LINK,
        imagen: form.imagen?.trim() || null,
      }
      const saved = editingId
        ? await convenioService.update(editingId, payload)
        : await convenioService.create(payload)

      setRecords((current) =>
        editingId
          ? current.map((record) => (record.id === editingId ? saved : record))
          : [...current, saved],
      )
      setMessage(editingId ? 'Convenio actualizado con éxito' : 'Convenio agregado con éxito')
      setForm(emptyForm)
      setEditingId(null)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!window.confirm('¿Eliminar este convenio?')) return
    try {
      await convenioService.remove(id)
      setRecords((current) => current.filter((record) => record.id !== id))
      if (editingId === id) resetForm()
      setMessage('Convenio eliminado')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const startEdit = (record) => {
    setEditingId(record.id)
    setForm({
      titulo: record.titulo,
      descripcion: record.descripcion,
      sector: record.sector,
      link: record.link || DEFAULT_CONVENIO_LINK,
      imagen: record.imagen || '',
    })
    setMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleImageUpload = async (event) => {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return
    setUploadingImage(true)
    setError('')
    try {
      const res = await uploadService.uploadImage(file)
      setForm((prev) => ({ ...prev, imagen: res.url }))
      setMessage('Imagen cargada. Presiona guardar para aplicar el cambio.')
    } catch (err) {
      setError(err.message || 'Error al subir la imagen del convenio')
    } finally {
      setUploadingImage(false)
    }
  }

  const filteredRecords = useMemo(() => {
    const term = searchTerm.toLowerCase().trim()
    return records.filter((r) => {
      if (selectedSectorFilter !== 'all' && r.sector !== selectedSectorFilter) return false
      if (!term) return true
      return (
        r.titulo.toLowerCase().includes(term) ||
        r.descripcion.toLowerCase().includes(term) ||
        r.sector.toLowerCase().includes(term)
      )
    })
  }, [records, selectedSectorFilter, searchTerm])

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Formulario de Creación / Edición */}
      <form onSubmit={submit} className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-800">
            {editingId ? 'Editar Convenio' : 'Nuevo Convenio'}
          </h3>
          {editingId && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
              Modo Edición (ID: {editingId})
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-slate-700">
            Título de la Institución / Convenio *
            <input
              type="text"
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
              required
              placeholder="Ej. Instituto Nacional de Estadística (INE)"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            />
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Sector *
            <select
              value={form.sector}
              onChange={(e) => setForm({ ...form, sector: e.target.value })}
              required
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            >
              {ALLOWED_SECTORS.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </label>

          <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
            Descripción del Convenio *
            <textarea
              rows={3}
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              required
              placeholder="Descripción del alcance y propósito del convenio..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            />
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Enlace del documento / convenio *
            <input
              type="url"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              required
              placeholder="https://drive.google.com/..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            />
          </label>

          <div className="text-sm font-semibold text-slate-700">
            <span>Imagen / Logo del Convenio (recomendado 400×400 px)</span>
            <div className="mt-1 flex flex-col gap-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.imagen}
                  onChange={(e) => setForm({ ...form, imagen: e.target.value })}
                  placeholder="/uploads/images/... o https://..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:border-umsa-blue hover:text-umsa-blue">
                  <span>{uploadingImage ? 'Subiendo...' : 'Subir'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingImage}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {form.imagen && (
                <div className="flex items-center gap-3">
                  <img
                    src={uploadService.resolveMediaUrl(form.imagen)}
                    alt="Vista previa del convenio"
                    className="h-12 w-12 rounded-lg border border-slate-200 bg-white object-contain p-1"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, imagen: '' })}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Quitar imagen
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-umsa-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#003666] disabled:opacity-50"
          >
            {saving ? 'Guardando...' : editingId ? 'Actualizar Convenio' : 'Guardar Convenio'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => resetForm()}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Alertas y Mensajes */}
      <div aria-live="polite" className="text-sm">
        {error && <div className="rounded-lg bg-red-50 p-3 text-red-700 border border-red-200">{error}</div>}
        {!error && message && <div className="rounded-lg bg-emerald-50 p-3 text-emerald-700 border border-emerald-200">{message}</div>}
      </div>

      {/* Filtros de la Tabla */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-400">Sector:</span>
          <button
            type="button"
            onClick={() => setSelectedSectorFilter('all')}
            className={`rounded-full px-3 py-1 text-xs font-bold transition ${
              selectedSectorFilter === 'all'
                ? 'bg-umsa-blue text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Todos ({records.length})
          </button>
          {ALLOWED_SECTORS.map((sector) => {
            const count = records.filter((r) => r.sector === sector).length
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSectorFilter(sector)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  selectedSectorFilter === sector
                    ? 'bg-umsa-blue text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sector} ({count})
              </button>
            )
          })}
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar convenios..."
          className="rounded-lg border border-slate-300 px-3 py-1 text-xs outline-none focus:border-umsa-blue"
        />
      </div>

      {/* Tabla de Registros */}
      {loading ? (
        <p className="text-sm text-slate-400">Cargando convenios...</p>
      ) : filteredRecords.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-400">
          No hay convenios en esta selección.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Institución / Título</th>
                <th className="px-4 py-3">Sector</th>
                <th className="px-4 py-3">Enlace</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/70 transition">
                  <td className="px-4 py-3">
                    {record.imagen ? (
                      <img
                        src={uploadService.resolveMediaUrl(record.imagen)}
                        alt={record.titulo}
                        className="h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-1"
                      />
                    ) : (
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-[10px] font-semibold text-slate-400">
                        Sin img
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-800">{record.titulo}</p>
                    <p className="mt-0.5 text-xs text-slate-500 max-w-md line-clamp-1">{record.descripcion}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#00447e]">
                      {record.sector}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <a
                      href={record.link || DEFAULT_CONVENIO_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block max-w-[200px] truncate font-medium text-umsa-blue hover:underline"
                      title={record.link || DEFAULT_CONVENIO_LINK}
                    >
                      {record.link || DEFAULT_CONVENIO_LINK}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(record)}
                      className="mr-3 text-xs font-bold text-umsa-blue hover:underline"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(record.id)}
                      className="text-xs font-bold text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
