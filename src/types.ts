export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  createdAt: number
  dueDate?: string
  userId: string
}

export interface Column {
  id: 'todo' | 'in-progress' | 'done'
  title: string
  tasks: Task[]
}
