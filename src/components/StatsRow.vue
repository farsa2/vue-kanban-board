<script setup lang="ts">
import { useBoardStore } from '../stores/board'
const store = useBoardStore()
</script>
<template>
  <section class="stats-grid">
    <div class="stat-card"><span>Total tasks</span><strong>{{ store.stats.total }}</strong></div>
    <div class="stat-card"><span>To do</span><strong>{{ store.stats.todo }}</strong></div>
    <div class="stat-card"><span>In progress</span><strong>{{ store.stats.doing }}</strong></div>
    <div class="stat-card"><span>Done</span><strong>{{ store.stats.done }}</strong></div>
  </section>
</template>