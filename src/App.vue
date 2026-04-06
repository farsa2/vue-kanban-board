<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Task } from './types'
import { useBoardStore } from './stores/board'
import KanbanHeader from './components/KanbanHeader.vue'
import StatsRow from './components/StatsRow.vue'
import KanbanColumn from './components/KanbanColumn.vue'
import TaskForm from './components/TaskForm.vue'
const store = useBoardStore()
const isModalOpen = ref(false)
const editingTask = ref<Task | null>(null)
onMounted(() => store.initialize())
const openCreateModal = () => { editingTask.value = null; isModalOpen.value = true }
const openEditModal = (task: Task) => { editingTask.value = task; isModalOpen.value = true }
const handleSubmit = (payload: Omit<Task, 'id' | 'createdAt'> | Task) => { 'id' in payload ? store.updateTask(payload) : store.addTask(payload) }
</script>
<template>
  <div class="app-shell">
    <div class="container">
      <KanbanHeader />
      <StatsRow />
      <div class="board-toolbar"><button class="btn-primary" @click="openCreateModal">New task</button></div>
      <main class="board-grid">
        <KanbanColumn title="To do" status="todo" :tasks="store.tasksByStatus('todo')" @edit="openEditModal" @delete="store.deleteTask" @move="store.moveTask" @reorder="store.reorderColumn" />
        <KanbanColumn title="In progress" status="doing" :tasks="store.tasksByStatus('doing')" @edit="openEditModal" @delete="store.deleteTask" @move="store.moveTask" @reorder="store.reorderColumn" />
        <KanbanColumn title="Done" status="done" :tasks="store.tasksByStatus('done')" @edit="openEditModal" @delete="store.deleteTask" @move="store.moveTask" @reorder="store.reorderColumn" />
      </main>
      <TaskForm v-model="isModalOpen" :editing-task="editingTask" @submit="handleSubmit" />
    </div>
  </div>
</template>