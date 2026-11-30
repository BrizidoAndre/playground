<script setup>
import {onMounted, onUnmounted, ref, useTemplateRef} from "vue";
import {Ball} from "@/helpers/Ball.js";

let canvasRef = useTemplateRef('canvasRef')
let ctx;
let canvasWidth;
let canvasHeight;
let canvasOffsetX = null;
let canvasOffsetY = null;
const getOffsets = (ev) => {
  canvasOffsetX = ev.offsetX;
  canvasOffsetY = ev.offsetY;
}
const resetOffsets = () => {
  canvasOffsetX = -Infinity;
  canvasOffsetY = -Infinity;
}
onMounted(() => {
  canvasRef.value.addEventListener('mousemove', getOffsets)
  canvasRef.value.addEventListener('mouseout', resetOffsets)
  ctx = canvasRef.value.getContext('2d');
  let bounding = canvasRef.value.getBoundingClientRect();
  canvasRef.value.width = bounding.width;
  canvasRef.value.height = bounding.height;
  canvasWidth = bounding.width;
  canvasHeight = bounding.height;
  createBalls();
  tick();
})
onUnmounted(() => {
  canvasRef.value.removeEventListener('mouseout', resetOffsets)
  canvasRef.value.removeEventListener('mousemove', getOffsets);
})
let balls = [];
const ballsCount = 800;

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
    ctx.closePath();
  }
  requestAnimationFrame(tick);
}

const createBalls = () => {
  balls = [];
  for (let i = 0; i < ballsCount; i++) {
    balls.push(new Ball(canvasWidth, canvasHeight));
  }
}
</script>

<template>
  <canvas class="canvas-container" ref="canvasRef" id="mainCanvas"></canvas>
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