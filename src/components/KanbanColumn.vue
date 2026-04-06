<script setup lang="ts">
import draggable from 'vuedraggable'
import type { Task, TaskStatus } from '../types'
import { ref, watch } from 'vue'
const props = defineProps<{ title: string; status: TaskStatus; tasks: Task[] }>()
const emit = defineEmits<{ (e: 'edit', task: Task): void; (e: 'delete', taskId: string): void; (e: 'move', taskId: string, status: TaskStatus): void; (e: 'reorder', status: TaskStatus, orderedIds: string[]): void }>()
const localTasks = ref<Task[]>([])
watch(() => props.tasks, tasks => { localTasks.value = [...tasks] }, { immediate: true })
const onChange = () => {
  emit('reorder', props.status, localTasks.value.map(task => task.id))
  localTasks.value.forEach(task => { if (task.status !== props.status) emit('move', task.id, props.status) })
}
</script>
<template>
  <section class="column">
    <div class="column-header"><h2>{{ title }}</h2><span>{{ tasks.length }}</span></div>
    <draggable v-model="localTasks" item-key="id" group="tasks" class="column-body" ghost-class="ghost-card" @change="onChange">
      <template #item="{ element }"><TaskCard :task="element" @edit="$emit('edit', $event)" @delete="$emit('delete', $event)" /></template>
    </draggable>
  </section>
</template>