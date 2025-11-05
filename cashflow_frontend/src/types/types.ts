export interface Account {
  id: number
  code: string
  title: string
  description: string
  type: string
  category: string
  image: string
  inCart?: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AccountsFilter {
  search?: string        // поиск по названию
  type?: string          // фильтр по типу (income/expense)
  category?: string      // фильтр по категории
  dateFrom?: string      // фильтр по дате создания (createdAt)
  dateTo?: string
}