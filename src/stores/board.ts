import { defineStore } from 'pinia'
import type { Task, TaskStatus } from '../types'
const KEY = 'kanban-board-state'
const initialTasks: Task[] = [
  { id: '1', title: 'Build auth page', description: 'Create sign-in page with validation and clean layout.', assignee: 'Denis', priority: 'high', status: 'todo', createdAt: '2026-03-01' },
  { id: '2', title: 'Connect users API', description: 'Load dashboard users and handle loading states.', assignee: 'Alex', priority: 'medium', status: 'doing', createdAt: '2026-03-03' },
  { id: '3', title: 'Prepare README', description: 'Document project features and setup.', assignee: 'Denis', priority: 'low', status: 'done', createdAt: '2026-03-05' }
]
export const useBoardStore = defineStore('board', {
  state: () => ({ tasks: [] as Task[], search: '' }),
  getters: {
    filteredTasks(state): Task[] {
      if (!state.search) return state.tasks
      const q = state.search.toLowerCase()
      return state.tasks.filter(task => task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q) || task.assignee.toLowerCase().includes(q))
    },
    tasksByStatus() { return (status: TaskStatus) => this.filteredTasks.filter(task => task.status === status) },
    stats(state) {
      return {
        total: state.tasks.length,
        todo: state.tasks.filter(t => t.status === 'todo').length,
        doing: state.tasks.filter(t => t.status === 'doing').length,
        done: state.tasks.filter(t => t.status === 'done').length,
      }
    },
  },
  actions: {
    initialize() {
      const saved = localStorage.getItem(KEY)
      this.tasks = saved ? JSON.parse(saved) : initialTasks
      this.persist()
    },
    persist() { localStorage.setItem(KEY, JSON.stringify(this.tasks)) },
    addTask(payload: Omit<Task, 'id' | 'createdAt'>) {
      this.tasks.unshift({ ...payload, id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10) })
      this.persist()
    },
    updateTask(updatedTask: Task) {
      this.tasks = this.tasks.map(task => task.id === updatedTask.id ? updatedTask : task)
      this.persist()
    },
    deleteTask(taskId: string) {
      this.tasks = this.tasks.filter(task => task.id !== taskId)
      this.persist()
    },
    moveTask(taskId: string, newStatus: TaskStatus) {
      const task = this.tasks.find(item => item.id === taskId)
      if (task) { task.status = newStatus; this.persist() }
    },
    reorderColumn(status: TaskStatus, orderedIds: string[]) {
      const same = this.tasks.filter(task => task.status === status)
      const other = this.tasks.filter(task => task.status !== status)
      const ordered = orderedIds.map(id => same.find(task => task.id == id)).filter(Boolean) as Task[]
      this.tasks = [...other, ...ordered]
      this.persist()
    },
    setSearch(value: string) { this.search = value },
  },
})