<script setup>
import {RouterLink, RouterView} from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <app-header/>
  <RouterView/>
</template>

<style scoped>

</style>
