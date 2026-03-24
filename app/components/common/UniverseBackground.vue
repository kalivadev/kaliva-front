<template>
  <div ref="containerRef" class="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
    <canvas ref="canvasRef" class="w-full h-full block"></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const containerRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let animationFrameId: number;
let resizeObserver: ResizeObserver;
let intersectionObserver: IntersectionObserver;
let isVisible = true;

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  vx: number;
  vy: number;
  flickerSpeed: number;
  flickerOffset: number;
  color: string;
  cellX: number;
  cellY: number;
}

const stars: Star[] = [];
const STAR_COUNT = 120; // Reduced from 200 for better perf
const COLORS = ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#D4AF37'];

// Spatial grid for O(n) constellation lookups
const CELL_SIZE = 120; // Same as connectionDistance
let gridCols = 0;
let gridRows = 0;
let grid: Map<number, number[]> = new Map();

function getCellKey(cx: number, cy: number): number {
  return cy * gridCols + cx;
}

function updateGrid() {
  grid.clear();
  for (let i = 0; i < stars.length; i++) {
    const star = stars[i]!;
    star.cellX = Math.floor(star.x / CELL_SIZE);
    star.cellY = Math.floor(star.y / CELL_SIZE);
    const key = getCellKey(star.cellX, star.cellY);
    let list = grid.get(key);
    if (!list) {
      list = [];
      grid.set(key, list);
    }
    list.push(i);
  }
}

function initStars(width: number, height: number) {
  stars.length = 0;
  gridCols = Math.ceil(width / CELL_SIZE) + 1;
  gridRows = Math.ceil(height / CELL_SIZE) + 1;

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.3,
      opacity: Math.random(),
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      flickerSpeed: 0.01 + Math.random() * 0.02,
      flickerOffset: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)] || '#FFFFFF',
      cellX: 0,
      cellY: 0
    });
  }
}

function animate() {
  // Skip rendering when not visible
  if (!isVisible) {
    animationFrameId = requestAnimationFrame(animate);
    return;
  }

  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const time = Date.now();

  // Update positions and draw stars
  for (let i = 0; i < stars.length; i++) {
    const star = stars[i]!;

    star.x += star.vx;
    star.y += star.vy;

    if (star.x < 0) star.x = width;
    if (star.x > width) star.x = 0;
    if (star.y < 0) star.y = height;
    if (star.y > height) star.y = 0;

    const twinkle = Math.sin(time * 0.002 * star.flickerSpeed + star.flickerOffset);
    const currentOpacity = 0.3 + (twinkle + 1) * 0.35;

    ctx.globalAlpha = currentOpacity * star.opacity;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Update spatial grid
  updateGrid();

  // Draw constellation lines using spatial grid (O(n) instead of O(n²))
  ctx.lineWidth = 0.5;
  ctx.strokeStyle = '#FFFFFF';
  const connectionDistance = CELL_SIZE;
  const connDistSq = connectionDistance * connectionDistance;

  for (let i = 0; i < stars.length; i++) {
    const starA = stars[i]!;
    // Only check neighboring cells (3x3 grid around current cell)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nx = starA.cellX + dx;
        const ny = starA.cellY + dy;
        if (nx < 0 || ny < 0 || nx >= gridCols || ny >= gridRows) continue;
        
        const neighbors = grid.get(getCellKey(nx, ny));
        if (!neighbors) continue;

        for (let k = 0; k < neighbors.length; k++) {
          const j = neighbors[k]!;
          if (j <= i) continue; // Avoid duplicates

          const starB = stars[j]!;
          const ddx = starA.x - starB.x;
          const ddy = starA.y - starB.y;
          const distSq = ddx * ddx + ddy * ddy;

          if (distSq < connDistSq) {
            const distance = Math.sqrt(distSq);
            const opacity = (1 - distance / connectionDistance) * 0.15;
            
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            ctx.moveTo(starA.x, starA.y);
            ctx.lineTo(starB.x, starB.y);
            ctx.stroke();
          }
        }
      }
    }
  }

  animationFrameId = requestAnimationFrame(animate);
}

function handleResize() {
  if (!containerRef.value || !canvasRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  
  const dpr = window.devicePixelRatio || 1;
  canvasRef.value.width = rect.width * dpr;
  canvasRef.value.height = rect.height * dpr;
  
  const ctx = canvasRef.value.getContext('2d');
  if (ctx) ctx.scale(dpr, dpr);

  gridCols = Math.ceil(rect.width / CELL_SIZE) + 1;
  gridRows = Math.ceil(rect.height / CELL_SIZE) + 1;

  initStars(rect.width, rect.height);
}

onMounted(() => {
  handleResize();
  
  resizeObserver = new ResizeObserver(() => handleResize());
  if (containerRef.value) {
    resizeObserver.observe(containerRef.value);
  }

  // IntersectionObserver: pause animation when not visible
  intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0].isIntersecting;
    },
    { threshold: 0 }
  );
  if (containerRef.value) {
    intersectionObserver.observe(containerRef.value);
  }

  animate();
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
  if (resizeObserver) resizeObserver.disconnect();
  if (intersectionObserver) intersectionObserver.disconnect();
});
</script>
