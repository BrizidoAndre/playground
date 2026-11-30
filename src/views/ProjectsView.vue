<script setup>
import CardProject from "@/components/CardProject.vue";
import {projects} from "@/helpers/utils.js";
</script>

<template>
  <div class="projects-grid">
    <card-project v-for="project in projects" v-bind="project" :key="project.id"/>
  </div>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}
</style>