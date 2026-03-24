<template>
  <button class="btn-kaliva-token btn-kaliva-token--ultimate-v4" type="button">
    <span class="btn-kaliva-token__text">
      <span class="btn-kaliva-token__main">
        <slot name="text"><span v-html="text"></span></slot>
      </span>
      <span class="btn-kaliva-token__hint">{{ subtext }}</span>
    </span>
    <span class="btn-kaliva-token__badge">
      <span class="btn-kaliva-token__badge-inner">
        <span class="btn-kaliva-token__badge-label font-dancuq">KA</span>
      </span>
    </span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  text?: string;
  subtext?: string;
}

withDefaults(defineProps<Props>(), {
  text: 'rejoindre <span class="font-dancuq">KALIVA</span>',
  subtext: 'accès privé' // Default from the design, but likely to be overridden e.g. "accès privé"
});
</script>

<style scoped>

.btn-kaliva-token {
  --kaliva-gradient: linear-gradient(135deg, #000000 0%, #333333 100%);
  --kaliva-radius-full: 999px;
  --kaliva-text: #f5f5f5;
  --kaliva-accent: #ffffff;
  
  font-family: "Quicksand", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1.1rem 0.8rem 1.5rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background:
    radial-gradient(circle at 0% 0%, rgba(255, 255, 255, 0.16), transparent 60%),
    linear-gradient(135deg, #000000 0%, #222222 60%, #333333 100%);
  color: var(--kaliva-text);
  cursor: pointer;
  box-shadow:
    0 0 0 1px rgba(255, 0, 0, 0.08),
    0 0 25px rgba(142, 142, 142, 0.95);
  transform: translateY(0);
  transition:
    transform 0.4s cubic-bezier(0.19, 1, 0.22, 1),
    box-shadow 0.4s cubic-bezier(0.19, 1, 0.22, 1),
    border-color 0.3s ease-out,
    background 0.35s ease-out;
}

.btn-kaliva-token__text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.btn-kaliva-token__main {
  font-size: 0.92rem;
  text-transform: none;
  letter-spacing: 0.18em;
  font-weight: 600;
}

.btn-kaliva-token__hint {
  font-size: 0.65rem;
  text-transform: none;
  letter-spacing: 0.18em;
  opacity: 0.62;
}

.btn-kaliva-token__badge {
  position: relative;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  background:
    radial-gradient(circle at 30% 0%, rgba(255, 255, 255, 0.35), transparent 65%),
    radial-gradient(circle at 70% 100%, rgba(255, 255, 255, 0.2), transparent 65%),
    linear-gradient(135deg, #111111, #333333);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.4),
    0 0 24px rgba(255, 255, 255, 0.5);
  overflow: hidden;
  /* Fix Safari border-radius overflow bug */
  -webkit-mask-image: -webkit-radial-gradient(white, black);
  mask-image: radial-gradient(white, black);
  isolation: isolate;
  transform: translateZ(0);
}

.btn-kaliva-token__badge::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: linear-gradient(125deg,
    rgba(255, 255, 255, 0.45),
    rgba(255, 255, 255, 0)
  );
  mix-blend-mode: screen;
  opacity: 0.6;
}

.btn-kaliva-token__badge-label {
  position: relative;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.btn-kaliva-token:hover,
.btn-kaliva-token:focus-visible {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.25),
    0 2px 25px rgba(0, 0, 0, 0.5);
  background:
    radial-gradient(circle at 0% 0%, rgba(255, 255, 255, 0.22), transparent 60%),
    linear-gradient(135deg, #000000 0%, #333333 100%);
  outline: none;
}

.btn-kaliva-token:active {
  transform: translateY(0);
  box-shadow: 0 14px 45px rgba(0, 0, 0, 0.9);
}

/* Base Badge Inner */
.btn-kaliva-token__badge-inner {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Animations */
@keyframes kaliva-token-float {
  0%, 100% {
    transform: translateY(0);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.4),
      0 0 18px rgba(255, 255, 255, 0.45);
  }
  50% {
    transform: translateY(-3px);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.6),
      0 0 26px rgba(255, 255, 255, 0.7);
  }
}

@keyframes kaliva-token-float-soft {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

@keyframes kaliva-orbit-ring {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes kaliva-cta-button-hover-loop {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-2px);
  }
}

@keyframes kaliva-cta-hover-loop-badge {
  0%, 60%, 100% {
    transform: translateX(0);
  }
  30% {
    transform: translateX(4px);
  }
}

@keyframes kaliva-cta-hover-loop-main {
  0%, 60%, 100% {
    transform: translateX(0);
  }
  30% {
    transform: translateX(-3px);
  }
}

/* Ultimate v4 Specifics */
.btn-kaliva-token--ultimate-v4 {
  position: relative;
  animation: kaliva-cta-button-hover-loop 4.4s ease-in-out infinite;
}

.btn-kaliva-token--ultimate-v4::before {
  content: "";
  position: absolute;
  inset: 0.12rem;
  border-radius: inherit;
  background: transparent;
  opacity: 0;
  pointer-events: none;
}

.btn-kaliva-token--ultimate-v4 .btn-kaliva-token__badge-inner {
  /* Animation removed to keep 'KA' centered and static */
  will-change: transform;
}

.btn-kaliva-token--ultimate-v4 .btn-kaliva-token__badge::after {
  content: "";
  position: absolute;
  inset: -35%;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: conic-gradient(from 0deg,
    rgba(255, 255, 255, 0.35),
    rgba(255, 255, 255, 0.02),
    rgba(255, 255, 255, 0.25),
    rgba(255, 255, 255, 0.02),
    rgba(255, 255, 255, 0.35)
  );
  mix-blend-mode: screen;
  opacity: 0.9;
  animation: kaliva-orbit-ring 5s linear infinite;
  pointer-events: none;
}

.btn-kaliva-token--ultimate-v4 .btn-kaliva-token__badge {
  animation: kaliva-cta-hover-loop-badge 4.4s ease-in-out infinite;
}

.btn-kaliva-token--ultimate-v4 .btn-kaliva-token__main {
  animation: kaliva-cta-hover-loop-main 4.4s ease-in-out infinite;
}

.btn-kaliva-token--ultimate-v4 .btn-kaliva-token__text {
  align-items: flex-start;
  text-align: left;
}

/* Stop animations on hover to let transitions (shadows/transform) take over */
.btn-kaliva-token--ultimate-v4:hover,
.btn-kaliva-token--ultimate-v4:hover .btn-kaliva-token__badge-inner,
.btn-kaliva-token--ultimate-v4:hover .btn-kaliva-token__badge::after,
.btn-kaliva-token--ultimate-v4:hover .btn-kaliva-token__badge,
.btn-kaliva-token--ultimate-v4:hover .btn-kaliva-token__main {
  animation: none;
}
</style>
