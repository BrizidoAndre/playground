<script setup>
import CardProject from "@/components/CardProject.vue";
import {projects} from "@/helpers/utils.js";
</script>

<template>
  <div class="projects-grid">
    <CardProject v-for="project in projects" v-bind="project" :key="project.id"/>
  </div>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}
</style>