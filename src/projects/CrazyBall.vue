<script setup>
import {onMounted, useTemplateRef} from "vue";
import {Ball} from "@/helpers/Ball.js";
import {useRoute} from "vue-router";

let canvasRef = useTemplateRef('canvasRef')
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
  let bounding = canvasRef.value.getBoundingClientRect();
  canvasRef.value.width = bounding.width;
  canvasRef.value.height = bounding.height;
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

  <div class="canvas-container">
    <h1>{{ route.name }}</h1>
    <p>Pass the mouse to see the balls increasing its size!</p>
    <canvas class=""
            ref="canvasRef"
            id="mainCanvas"
            @mouseout="resetOffsets"
            @mousemove="getOffsets"></canvas>
  </div>
</template>

<style scoped>
.canvas-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 1.5rem;
  height: 100%;
  max-height: 680px;
  margin: 3rem auto;
  overflow: hidden;
  position: relative;
}

#mainCanvas {
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  display: block;
  width: 100%;
  height: 100%;
}

</style>