import { httpClient } from './http-client'

export const userService = {
  async findAll() {
    const response = await httpClient('/users')
    return response.json()
  },

  async create(data) {
    const response = await httpClient('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async update(id, data) {
    const response = await httpClient(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async remove(id) {
    const response = await httpClient(`/users/${id}`, { method: 'DELETE' })
    return response.json()
  },
}
