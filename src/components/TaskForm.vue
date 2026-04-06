<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { Task } from '../types'
const props = defineProps<{ modelValue: boolean; editingTask: Task | null }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'submit', value: Omit<Task, 'id' | 'createdAt'> | Task): void }>()
const form = reactive({ title: '', description: '', assignee: '', priority: 'medium' as Task['priority'], status: 'todo' as Task['status'] })
watch(() => props.editingTask, task => {
  if (!task) { form.title=''; form.description=''; form.assignee=''; form.priority='medium'; form.status='todo'; return }
  form.title=task.title; form.description=task.description; form.assignee=task.assignee; form.priority=task.priority; form.status=task.status
}, { immediate: true })
const close = () => emit('update:modelValue', false)
const handleSubmit = () => {
  if (!form.title.trim() || !form.assignee.trim()) return
  emit('submit', props.editingTask ? { ...props.editingTask, ...form } : { ...form })
  close()
}
</script>
<template>
  <div v-if="modelValue" class="modal-backdrop" @click.self="close">
    <div class="modal-card">
      <div class="modal-header"><h2>{{ editingTask ? 'Edit task' : 'Create task' }}</h2><button class="icon-btn" @click="close">×</button></div>
      <div class="form-grid">
        <label><span>Title</span><input v-model="form.title" class="input" type="text" /></label>
        <label><span>Assignee</span><input v-model="form.assignee" class="input" type="text" /></label>
        <label class="full"><span>Description</span><textarea v-model="form.description" class="textarea" rows="4" /></label>
        <label><span>Priority</span><select v-model="form.priority" class="input"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
        <label><span>Status</span><select v-model="form.status" class="input"><option value="todo">To do</option><option value="doing">In progress</option><option value="done">Done</option></select></label>
      </div>
      <div class="modal-actions"><button class="btn-secondary" @click="close">Cancel</button><button class="btn-primary" @click="handleSubmit">{{ editingTask ? 'Save changes' : 'Create task' }}</button></div>
    </div>
  </div>
</template>