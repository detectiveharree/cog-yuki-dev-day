import api from './api'

export interface Contact {
  id: string
  name: string
  email: string
  phone: string
  vatNumber: string
  kvkNumber: string
  iban: string
  address: Address
  type: 'customer' | 'supplier' | 'both'
}

export interface Address {
  street: string
  houseNumber: string
  postalCode: string
  city: string
  country: string
}

interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export const contactService = {
  async getContacts(params?: { search?: string; type?: string; page?: number }): Promise<PaginatedResponse<Contact>> {
    const { data } = await api.get<PaginatedResponse<Contact>>('/contacts', { params })
    return data
  },

  async getContact(id: string): Promise<Contact> {
    const { data } = await api.get<Contact>(`/contacts/${id}`)
    return data
  },

  async createContact(contact: Partial<Contact>): Promise<Contact> {
    const { data } = await api.post<Contact>('/contacts', contact)
    return data
  },

  async updateContact(id: string, contact: Partial<Contact>): Promise<Contact> {
    const { data } = await api.put<Contact>(`/contacts/${id}`, contact)
    return data
  },

  async deleteContact(id: string): Promise<void> {
    await api.delete(`/contacts/${id}`)
  },
}
