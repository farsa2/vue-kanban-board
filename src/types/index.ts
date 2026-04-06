export type TaskStatus = 'todo' | 'doing' | 'done'
export interface Task {
  id: string
  title: string
  description: string
  assignee: string
  priority: 'low' | 'medium' | 'high'
  status: TaskStatus
  createdAt: string
}