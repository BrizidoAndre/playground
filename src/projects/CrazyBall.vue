<script setup>
import {onMounted, useTemplateRef} from "vue";
import {Ball} from "@/helpers/canvas_helpers/Ball.js";
import {useRoute} from "vue-router";

let canvasRef = useTemplateRef('canvasRef')
let containerRef = useTemplateRef('containerRef');
let ctx;
let canvasWidth;
let canvasHeight;
let canvasOffsetX = -Infinity;
let canvasOffsetY = -Infinity;
const getOffsets = (ev) => {
  canvasOffsetX = ev.offsetX;
  canvasOffsetY = ev.offsetY;
}
const resetOffsets = () => {
  canvasOffsetX = -Infinity;
  canvasOffsetY = -Infinity;
}
onMounted(() => {
  ctx = canvasRef.value.getContext('2d');
  startBalls();
  window.addEventListener('resize', resize)
})
const startBalls = () => {
  let bounding = containerRef.value.getBoundingClientRect();
  let pixelRatio = window.devicePixelRatio;
  canvasRef.value.width = bounding.width * pixelRatio;
  canvasRef.value.height = bounding.height * pixelRatio;
  ctx.scale(pixelRatio, pixelRatio)
  canvasWidth = bounding.width;
  canvasHeight = bounding.height;
  createBalls();
  tick();
}
const resize = (ev) => {
  cancelAnimationFrame(requestAnimationId);
  startBalls();
}
let balls = [];
const ballsCount = 4000;
let requestAnimationId;

const tick = () => {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  for (let i = 0; i < ballsCount; i++) {
    let ball = balls[i];
    ball.x = ball.x + ball.xVelocity;
    ball.y = ball.y + ball.yVelocity;
    ball.checkHit(canvasWidth, canvasHeight);
    ball.getDistanceFromPoint(canvasOffsetX, canvasOffsetY);

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2)
    ctx.fillStyle = ball.color;
    ctx.fill();
  }
  requestAnimationId = requestAnimationFrame(tick);
}

const createBalls = () => {
  balls = [];
  for (let i = 0; i < ballsCount; i++) {
    balls.push(new Ball(canvasWidth, canvasHeight));
  }
}
const route = useRoute();
</script>

<template>
  <div class="container">
    <h1>{{ route.name }}</h1>
    <p>Pass the mouse to see the balls increasing its size!</p>
    <div class="canvas-container" ref="containerRef">
      <canvas
          ref="canvasRef"
          id="mainCanvas"
          @mouseout="resetOffsets"
          @mousemove="getOffsets"></canvas>
    </div>
  </div>
</template>

<style scoped>
.container {
  margin-top: 2rem;
}

#mainCanvas {
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  display: block;
  width: 100%;
  height: 100%;
}

</style>