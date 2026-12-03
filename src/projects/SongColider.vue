<script setup>
import {onMounted, onUnmounted, useTemplateRef} from "vue";
import {BouncingEllipse} from "@/helpers/canvas_helpers/BouncingEllipse.js";
import {getRandomIntInclusive} from "@/helpers/utils.js";

let canvasRef = useTemplateRef('canvasRef')
let containerRef = useTemplateRef('containerRef');
let ctx;
let canvasWidth;
let canvasHeight;

const updateDimensions = () => {
  let bounding = containerRef.value.getBoundingClientRect();
  let pixelRatio = window.devicePixelRatio || 1;
  canvasRef.value.width = bounding.width * pixelRatio;
  canvasRef.value.height = bounding.height * pixelRatio;
  ctx.scale(pixelRatio, pixelRatio);
  canvasWidth = bounding.width;
  canvasHeight = bounding.height;
}

const registerCanvas = () => {
  ctx = canvasRef.value.getContext('2d');
  updateDimensions()
  window.addEventListener('resize', updateDimensions);
  createEntities()
  step();
}

onMounted(registerCanvas)
onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
  window.removeEventListener('resize', updateDimensions);
})

let balls = [];
let ballCount = 0;
const createEntities = () => {
  for (let i = 0; i < ballCount; i++) {
    let size = getRandomIntInclusive(BouncingEllipse.MIN_SIZE, BouncingEllipse.MAX_SIZE);
    let ball = new BouncingEllipse(getRandomIntInclusive(0, canvasWidth),
        getRandomIntInclusive(0, canvasHeight),
        size,
        size,
        0,
        0,
        canvasHeight);
    balls.push(ball);
  }
}

let animationFrameId;
const step = async () => {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  for (let i = 0; i < balls.length; i++) {
    const ball = balls[i];
    ctx.fillStyle = 'red';

    if (!ball.move(canvasWidth, canvasHeight)) {
      balls.splice(i, 1);
    }
    draw(ball);
  }
  animationFrameId = requestAnimationFrame(step)
}
const draw = (ball = new BouncingEllipse()) => {
  ctx.save();
  ctx.beginPath();
  ctx.strokeStyle = '#CBC3E3';
  ctx.lineWidth = 3;
  ctx.ellipse(ball.x, ball.y, ball.width, ball.height, 0, 0, 2 * Math.PI);
  ctx.strokeStyle = ball.color;
  ctx.strokeOpacity
  ctx.stroke();
  ctx.fillStyle = ball.color;
  ctx.fill();
  ctx.closePath();
  ctx.restore();
}

const createBall = (ev) => {
  let x = ev.offsetX;
  let y = ev.offsetY;
  balls.push(BouncingEllipse.createRandom(x, y))
}
</script>

<template>
  <div class="container">
    <h1>Song Collider</h1>
    <p>Click the canvas to see the balls creating a tune (not necessarily pleasant)</p>
    <div class="canvas-container" ref="containerRef">
      <canvas
          ref="canvasRef"
          @click="createBall"
          id="mainCanvas"></canvas>
    </div>
  </div>
</template>

<style scoped>
.container {
  margin-top: 2rem;
}

#mainCanvas {
  display: block;
  width: 100%;
  height: 100%;
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
}
</style>