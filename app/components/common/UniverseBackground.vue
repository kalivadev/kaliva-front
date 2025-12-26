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
}

const stars: Star[] = [];
const STAR_COUNT = 200; // Adjustable density
const COLORS = ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#D4AF37']; // Whites + Kaliva Gold

function initStars(width: number, height: number) {
  stars.length = 0;
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.3, // 0.3px to 1.5px
      opacity: Math.random(),
      vx: (Math.random() - 0.5) * 0.1, // Slow drift X
      vy: (Math.random() - 0.5) * 0.1, // Slow drift Y
      flickerSpeed: 0.01 + Math.random() * 0.02,
      flickerOffset: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)] || '#FFFFFF'
    });
  }
}

function animate() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  // Clear with a very slight fade for trail effect? No, clean clear for crisp stars.
  ctx.clearRect(0, 0, width, height);

  stars.forEach(star => {
    // Update position
    star.x += star.vx;
    star.y += star.vy;

    // Wrap around screen
    if (star.x < 0) star.x = width;
    if (star.x > width) star.x = 0;
    if (star.y < 0) star.y = height;
    if (star.y > height) star.y = 0;

    // Update twinkle/opacity
    // Sine wave oscillation for smooth twinkling
    const time = Date.now();
    const twinkle = Math.sin(time * 0.002 * star.flickerSpeed + star.flickerOffset); 
    // Map -1..1 to 0.3..1 (never fully invisible)
    const currentOpacity = 0.3 + (twinkle + 1) * 0.35; 

    // Draw
    ctx.globalAlpha = currentOpacity * star.opacity; // Combine base opacity with twinkle
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw constellation lines
  ctx.lineWidth = 0.5;
  const connectionDistance = 120; // Distance threshold for connecting stars
  
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const starA = stars[i];
      const starB = stars[j];
      
      if (!starA || !starB) continue;

      const dx = starA.x - starB.x;
      const dy = starA.y - starB.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < connectionDistance) {
        // Calculate opacity based on distance - closer = more opaque
        // Max opacity is low (0.15) for subtlety
        const opacity = (1 - distance / connectionDistance) * 0.15;
        
        ctx.globalAlpha = opacity;
        ctx.strokeStyle = '#FFFFFF'; // or starA.color if we want colored lines
        ctx.beginPath();
        ctx.moveTo(starA.x, starA.y);
        ctx.lineTo(starB.x, starB.y);
        ctx.stroke();
      }
    }
  }

  // Optional: subtle nebula/glow can be drawn with large blurry circles if desired, 
  // but "modern universe" often relies on crisp stars and maybe gradients.
  // The User wanted "on the black #111111", so we keep the background transparent 
  // unless we want to enhance the BG here. 
  // Let's assume the parent handles the BG color.

  animationFrameId = requestAnimationFrame(animate);
}

function handleResize() {
  if (!containerRef.value || !canvasRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  
  // Set actual canvas size to match display size for sharp rendering
  // Consider device pixel ratio for retina screens
  const dpr = window.devicePixelRatio || 1;
  canvasRef.value.width = rect.width * dpr;
  canvasRef.value.height = rect.height * dpr;
  
  const ctx = canvasRef.value.getContext('2d');
  if (ctx) ctx.scale(dpr, dpr);

  // Re-init stars for new dimensions (logical size)
  initStars(rect.width, rect.height);
}

onMounted(() => {
  handleResize();
  
  resizeObserver = new ResizeObserver(() => handleResize());
  if (containerRef.value) {
    resizeObserver.observe(containerRef.value);
  }

  animate();
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
  if (resizeObserver) resizeObserver.disconnect();
});
</script>
