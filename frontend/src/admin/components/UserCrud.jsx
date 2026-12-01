import { useEffect, useMemo, useState } from 'react'
import { userService } from '../services/user.service'
import { authService } from '../services/auth.service'
import { IconEdit, IconLock, IconSearch, IconTrash, IconUsers } from './Icons'

const FCPN_EMAIL_REGEX = /^[^\s@]+@fcpn\.edu\.bo$/i

const emptyForm = {
  email: '',
  password: '',
  confirmPassword: '',
}

export default function UserCrud() {
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let isMounted = true

    Promise.all([
      userService.findAll(),
      authService.verifySession().catch(() => null),
    ])
      .then(([usersData, meData]) => {
        if (!isMounted) return
        setUsers(usersData)
        setCurrentUser(meData)
        setError('')
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const trimmedEmail = form.email.trim().toLowerCase()
  const isEmailDomainValid = trimmedEmail === '' || FCPN_EMAIL_REGEX.test(trimmedEmail)

  const resetForm = (clearMessage = true) => {
    setForm(emptyForm)
    setEditingId(null)
    setShowPassword(false)
    if (clearMessage) setMessage('')
    setError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!FCPN_EMAIL_REGEX.test(trimmedEmail)) {
      setError('El correo electrónico debe terminar obligatoriamente en @fcpn.edu.bo (ej. usuario@fcpn.edu.bo).')
      return
    }

    if (!editingId) {
      if (form.password.length < 8) {
        setError('La contraseña debe tener al menos 8 caracteres.')
        return
      }
      if (form.password !== form.confirmPassword) {
        setError('Las contraseñas no coinciden.')
        return
      }
    } else if (form.password.length > 0) {
      if (form.password.length < 8) {
        setError('La nueva contraseña debe tener al menos 8 caracteres.')
        return
      }
      if (form.password !== form.confirmPassword) {
        setError('Las contraseñas no coinciden.')
        return
      }
    }

    setSaving(true)
    try {
      if (editingId) {
        const payload = { email: trimmedEmail }
        if (form.password.length > 0) {
          payload.password = form.password
        }
        const saved = await userService.update(editingId, payload)
        setUsers((current) =>
          current
            .map((user) => (user.id === editingId ? saved : user))
            .sort((a, b) => a.email.localeCompare(b.email)),
        )
        if (currentUser?.id === editingId) {
          setCurrentUser(saved)
        }
        setMessage('Usuario actualizado con éxito.')
      } else {
        const saved = await userService.create({
          email: trimmedEmail,
          password: form.password,
        })
        setUsers((current) =>
          [...current, saved].sort((a, b) => a.email.localeCompare(b.email)),
        )
        setMessage('Usuario administrador creado con éxito.')
      }

      setForm(emptyForm)
      setEditingId(null)
      setShowPassword(false)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const startEdit = (user) => {
    setEditingId(user.id)
    setForm({
      email: user.email,
      password: '',
      confirmPassword: '',
    })
    setError('')
    setMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const remove = async (user) => {
    if (currentUser?.id === user.id) {
      setError('No puedes eliminar tu propia cuenta mientras tienes sesión iniciada.')
      return
    }
    if (!window.confirm(`¿Eliminar al usuario "${user.email}"? Esta acción no se puede deshacer.`)) {
      return
    }

    setError('')
    setMessage('')
    try {
      await userService.remove(user.id)
      setUsers((current) => current.filter((item) => item.id !== user.id))
      if (editingId === user.id) resetForm(false)
      setMessage(`Usuario "${user.email}" eliminado correctamente.`)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const filteredUsers = useMemo(() => {
    const term = searchTerm.toLowerCase().trim()
    if (!term) return users
    return users.filter((u) => u.email.toLowerCase().includes(term))
  }, [users, searchTerm])

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Encabezado */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-umsa-blue">
            <IconUsers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Gestión de Usuarios</h2>
            <p className="mt-1 text-sm text-slate-500">
              Administra las cuentas con acceso al panel de administración. Solo se permiten correos institucionales{' '}
              <span className="font-semibold text-umsa-blue">@fcpn.edu.bo</span>.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          {users.length} {users.length === 1 ? 'usuario registrado' : 'usuarios registrados'}
        </span>
      </div>

      {/* Formulario de Creación / Edición */}
      <form onSubmit={submit} className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-800">
            {editingId ? 'Editar Usuario Administrador' : 'Nuevo Usuario Administrador'}
          </h3>
          {editingId && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
              Modo Edición
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
            Correo Institucional (@fcpn.edu.bo) *
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              autoComplete="off"
              placeholder="Ej. nombre.apellido@fcpn.edu.bo"
              className={`mt-1 w-full rounded-lg border bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:ring-1 ${
                !isEmailDomainValid
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-umsa-blue focus:ring-umsa-blue'
              }`}
            />
            <span
              className={`mt-1 block text-xs font-normal ${
                !isEmailDomainValid ? 'font-medium text-red-600' : 'text-slate-500'
              }`}
            >
              {!isEmailDomainValid
                ? 'El correo debe terminar obligatoriamente en @fcpn.edu.bo'
                : 'Requisito obligatorio: el correo debe terminar en @fcpn.edu.bo'}
            </span>
          </label>

          <label className="text-sm font-semibold text-slate-700">
            {editingId ? 'Nueva Contraseña (opcional)' : 'Contraseña *'}
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={!editingId}
              minLength={editingId ? undefined : 8}
              autoComplete="new-password"
              placeholder={editingId ? 'Dejar vacío para mantener la actual' : 'Mínimo 8 caracteres'}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            />
          </label>

          <label className="text-sm font-semibold text-slate-700">
            {editingId ? 'Confirmar Nueva Contraseña' : 'Confirmar Contraseña *'}
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              required={!editingId || form.password.length > 0}
              minLength={editingId && form.password.length === 0 ? undefined : 8}
              autoComplete="new-password"
              placeholder="Repite la contraseña"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-umsa-blue focus:ring-1 focus:ring-umsa-blue"
            />
          </label>
        </div>

        <label className="inline-flex w-fit cursor-pointer items-center gap-2 text-xs font-medium text-slate-600 select-none">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 text-umsa-blue focus:ring-umsa-blue"
          />
          Mostrar contraseñas
        </label>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={saving || !isEmailDomainValid}
            className="rounded-lg bg-umsa-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#003666] disabled:opacity-50"
          >
            {saving ? 'Guardando...' : editingId ? 'Actualizar Usuario' : 'Crear Usuario'}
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
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
            {error}
          </div>
        )}
        {!error && message && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">
            {message}
          </div>
        )}
      </div>

      {/* Buscador */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Lista de administradores
        </span>
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por correo..."
            className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-umsa-blue"
          />
          <span className="pointer-events-none absolute left-2.5 top-2 text-slate-400">
            <IconSearch className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Tabla de Usuarios */}
      {loading ? (
        <p className="text-sm text-slate-400">Cargando usuarios...</p>
      ) : filteredUsers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-400">
          No se encontraron usuarios con ese criterio.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3">Correo electrónico</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => {
                const isSelf = currentUser?.id === user.id
                return (
                  <tr key={user.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{user.email}</span>
                        {isSelf && (
                          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-umsa-blue">
                            Tu cuenta
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                        <IconLock className="h-3 w-3" />
                        Administrador
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(user)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-umsa-blue hover:text-umsa-blue"
                        >
                          <IconEdit className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(user)}
                          disabled={isSelf}
                          title={
                            isSelf
                              ? 'No puedes eliminar tu propia cuenta'
                              : 'Eliminar usuario'
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <IconTrash className="h-3.5 w-3.5" />
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
