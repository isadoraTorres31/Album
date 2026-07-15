export interface User {
  id: string
  name: string
  email: string
  password: string
  collection: string[]
}

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Gabriel Silva',
    email: 'gabriel@example.com',
    password: 'copa2026',
    collection: ['sticker-1', 'sticker-5']
  }
]
