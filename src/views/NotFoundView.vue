<script setup>

</script>

<template>
  <div class="container">
    <h1>Página não encontrada 😵</h1>
    <p class="paragraph">
      If you want to return go back to
      <router-link to="/" class="btn-primary">projects page</router-link>
    </p>
  </div>
</template>

<style scoped>
.container {
  padding-top: 4rem;
  text-align: center;
}

.btn-primary {
  margin-top: 2rem;
  font-weight: bolder;
}

.paragraph {
  margin-top: 4rem;
}
</style>