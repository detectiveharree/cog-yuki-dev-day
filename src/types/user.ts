export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  activeDomain: string
  domains: Domain[]
  locale: 'nl' | 'fr' | 'en'
  avatarUrl: string | null
}

export type UserRole = 'admin' | 'accountant' | 'client' | 'viewer'

export interface Domain {
  id: string
  name: string
  kvkNumber: string
  vatNumber: string
  fiscalYearEnd: string
}
