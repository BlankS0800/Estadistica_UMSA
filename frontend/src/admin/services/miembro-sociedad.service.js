import { httpClient } from './http-client'

export const miembroSociedadService = {
  async findAll() {
    const response = await httpClient('/miembro-sociedad')
    return response.json()
  },

  async findOne(id) {
    const response = await httpClient(`/miembro-sociedad/${id}`)
    return response.json()
  },

  async create(data) {
    const response = await httpClient('/miembro-sociedad', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async update(id, data) {
    const response = await httpClient(`/miembro-sociedad/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async remove(id) {
    await httpClient(`/miembro-sociedad/${id}`, { method: 'DELETE' })
  },
}
