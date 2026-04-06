<script setup lang="ts">
import type { Task } from '../types'
defineProps<{ task: Task }>()
defineEmits<{ (e: 'edit', task: Task): void; (e: 'delete', taskId: string): void }>()
</script>
<template>
  <article class="task-card">
    <div class="task-top">
      <span class="priority" :data-priority="task.priority">{{ task.priority }}</span>
      <div class="task-actions"><button class="icon-btn" @click="$emit('edit', task)">Edit</button><button class="icon-btn danger" @click="$emit('delete', task.id)">Delete</button></div>
    </div>
    <h3>{{ task.title }}</h3>
    <p>{{ task.description }}</p>
    <div class="task-meta"><span>{{ task.assignee }}</span><span>{{ task.createdAt }}</span></div>
  </article>
</template>