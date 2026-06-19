<script setup lang="ts">
import { useRoute } from "vue-router"

const route = useRoute()

const projectId = route.params.id
</script>

<template>
  <h1>Project Detail</h1>
  <p>Project ID: {{ projectId }}</p>
</template>