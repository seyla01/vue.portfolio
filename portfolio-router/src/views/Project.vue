<script setup lang="ts">
import { useRouter } from "vue-router"

const router = useRouter()

const projects = [
  { id: 1, name: "Portfolio Website" },
  { id: 2, name: "Todo App" },
  { id: 3, name: "Blog System" }
]

function goToProject(id: number) {
  router.push(`/projects/${id}`)
}
</script>

<template>
  <h1>Projects</h1>

  <ul>
    <li v-for="p in projects" :key="p.id">
      {{ p.name }}
      <button @click="goToProject(p.id)">View</button>
    </li>
  </ul>
</template>