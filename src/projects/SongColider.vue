<script setup>

</script>

<template>

  <canvas class="canvas-container"
          ref="canvasRef"
          id="mainCanvas"></canvas>
</template>

<style scoped>

.canvas-container {
  width: 100%;
  max-width: 1100px;
  height: 100%;
  max-height: 680px;
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  margin: 3rem auto;
  overflow: hidden;
  position: relative;
}

#mainCanvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>