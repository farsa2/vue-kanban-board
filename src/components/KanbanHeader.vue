<script setup lang="ts">
import { computed } from 'vue'
import { useBoardStore } from '../stores/board'
const store = useBoardStore()
const search = computed({ get: () => store.search, set: (value: string) => store.setSearch(value) })
</script>
<template>
  <header class="topbar">
    <div>
      <h1 class="page-title">Vue Kanban Board</h1>
      <p class="page-subtitle">Drag-and-drop board built with Vue 3, Pinia and localStorage.</p>
    </div>
    <div class="topbar-actions"><input v-model="search" class="input" type="text" placeholder="Search tasks" /></div>
  </header>
</template>