<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { ChevronRight, Compass, Mouse, Play, Square } from 'lucide-vue-next';
import {
  JOURNEY_STOPS,
  PROFILE,
  computeExperienceYears,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import { PortfolioScene } from '../three/PortfolioScene';
import type { ProjectedNodeLabel } from '../three/orbitalNodes';
import { soundEngine } from '../audio/soundEngine';

const props = defineProps<{
  activeChapter: ChapterId;
  scrollTarget: number;
  scrollCurrent: number;
  exploded: number;
  finish: FinishId;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  hudHidden: boolean;
  tourActive: boolean;
}>();

const emit = defineEmits<{
  (e: 'select-chapter', id: ChapterId): void;
  (e: 'scroll-step', dir: -1 | 1): void;
  (e: 'scroll-sync', progress: number, activeChapter: ChapterId): void;
  (e: 'toggle-tour'): void;
  (e: 'user-interact'): void;
}>();

const canvasMountRef = ref<HTMLElement | null>(null);
const projectedLabels = ref<ProjectedNodeLabel[]>([]);
const webglUnavailable = ref(false);
const experienceYears = computeExperienceYears();

let sceneInstance: PortfolioScene | null = null;
let touchStartY = 0;
let wheelAccumulator = 0;
let lastStepTime = 0;
let wheelResetTimer: number | null = null;

const currentStop = computed(
  () =>
    JOURNEY_STOPS.find((s) => s.id === props.activeChapter) ?? JOURNEY_STOPS[0]
);

const progressPercent = computed(() =>
  Math.round(Math.min(100, Math.max(0, props.scrollCurrent * 100)))
);

/**
 * Intercepts wheel events to snap cleanly chapter-by-chapter along the 3D spline
 * with trackpad inertia protection, while preserving native scroll inside the
 * chapter dossier panel when reading long content.
 */
function handleWheel(event: WheelEvent) {
  const target = event.target as HTMLElement | null;
  const scrollContainer = target?.closest('.dossier-scroll') as HTMLElement | null;

  if (scrollContainer) {
    const canScrollDown =
      scrollContainer.scrollTop + scrollContainer.clientHeight <
      scrollContainer.scrollHeight - 2;
    const canScrollUp = scrollContainer.scrollTop > 2;
    if ((event.deltaY > 0 && canScrollDown) || (event.deltaY < 0 && canScrollUp)) {
      return;
    }
  }

  if (target?.closest('[role="dialog"]')) return;

  event.preventDefault();

  const now = performance.now();
  // Cooldown prevents MacBook trackpad momentum from skipping multiple chapters at once
  if (now - lastStepTime < 520) return;

  const raw =
    event.deltaMode === 1
      ? event.deltaY * 28
      : event.deltaMode === 2
        ? event.deltaY * 320
        : event.deltaY;

  wheelAccumulator += raw;

  if (wheelResetTimer !== null) {
    window.clearTimeout(wheelResetTimer);
  }
  wheelResetTimer = window.setTimeout(() => {
    wheelAccumulator = 0;
  }, 180);

  if (Math.abs(wheelAccumulator) >= 32) {
    const dir: -1 | 1 = wheelAccumulator > 0 ? 1 : -1;
    wheelAccumulator = 0;
    lastStepTime = now;
    emit('scroll-step', dir);
  }
}

function handleTouchStart(event: TouchEvent) {
  if (event.touches.length === 1) {
    touchStartY = event.touches[0].clientY;
  }
}

function handleTouchMove(event: TouchEvent) {
  if (event.touches.length !== 1) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest('.dossier-scroll') || target?.closest('[role="dialog"]')) {
    return;
  }
  const now = performance.now();
  if (now - lastStepTime < 520) return;

  const currentY = event.touches[0].clientY;
  const dy = touchStartY - currentY;
  if (Math.abs(dy) >= 48) {
    touchStartY = currentY;
    lastStepTime = now;
    emit('scroll-step', dy > 0 ? 1 : -1);
  }
}

onMounted(() => {
  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('touchstart', handleTouchStart, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: true });

  if (!canvasMountRef.value) return;
  try {
    sceneInstance = new PortfolioScene(canvasMountRef.value, {
      onNodeHover: (id) => {
        if (id) soundEngine.playHover();
      },
      onNodeSelect: (id: NodeChapterId) => {
        emit('select-chapter', id);
      },
      onCorePulse: () => {
        soundEngine.playSelect(523.25);
      },
      onFloorRipple: () => {
        soundEngine.playHover();
      },
      onLabelsUpdate: (labels) => {
        projectedLabels.value = labels;
      },
      onScrollSync: (progress, activeChapter) => {
        emit('scroll-sync', progress, activeChapter);
      },
      onUserInteract: () => {
        emit('user-interact');
      },
      onContextLost: () => {
        webglUnavailable.value = true;
      },
      onContextRestored: () => {
        webglUnavailable.value = false;
      },
    });
  } catch {
    webglUnavailable.value = true;
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('wheel', handleWheel);
  window.removeEventListener('touchstart', handleTouchStart);
  window.removeEventListener('touchmove', handleTouchMove);
  sceneInstance?.dispose();
  sceneInstance = null;
});

watch(
  () => props.scrollTarget,
  (val) => {
    sceneInstance?.setScrollTarget(val);
  }
);

watch(
  () => props.exploded,
  (val) => {
    sceneInstance?.setExploded(val);
  }
);

watch(
  () => props.finish,
  (val) => {
    sceneInstance?.setFinish(val);
  }
);

watch(
  () => props.cameraTrigger,
  () => {
    sceneInstance?.focusCameraPreset(props.cameraPreset);
  }
);
</script>

<template>
  <main class="relative w-full h-full overflow-hidden bg-[#07090F]">
    <!-- Dedicated isolated WebGL canvas container -->
    <div
      ref="canvasMountRef"
      class="absolute inset-0 w-full h-full"
      aria-label="Scène 3D interactive du portfolio de Lucas Pauzies"
    />

    <!-- Graceful fallback if WebGL is unavailable or context is lost -->
    <div
      v-if="webglUnavailable"
      class="absolute inset-0 z-10 flex items-center justify-center p-8 bg-[#07090F]"
    >
      <div class="max-w-md text-center space-y-3">
        <Compass class="w-10 h-10 mx-auto text-amber-400" />
        <h1 class="font-display text-2xl font-semibold text-white">
          {{ PROFILE.name }}
        </h1>
        <p class="text-sm text-slate-400 leading-relaxed">
          Le rendu 3D WebGL n’est pas disponible sur cet environnement. Utilisez
          la barre de navigation ou le fil d’Ariane ci-dessous pour explorer
          chaque chapitre du portfolio.
        </p>
      </div>
    </div>

    <!-- 3D-Projected Spatial Callout Reticles (semantic DOM labels anchored to 3D beacons) -->
    <div
      v-if="!webglUnavailable && !hudHidden"
      class="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <button
        v-for="item in projectedLabels"
        :key="item.id"
        type="button"
        class="pointer-events-auto absolute top-0 left-0 flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs transition-opacity duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        :class="[
          item.isActive
            ? 'bg-[#0B0E17]/96 border-amber-400/80 text-amber-300 shadow-lg'
            : item.isHovered
              ? 'bg-[#0B0E17]/94 border-white/35 text-white'
              : 'bg-[#0B0E17]/78 border-white/12 text-slate-300 hover:border-white/30 hover:text-white',
          item.visible ? 'opacity-100' : 'opacity-0 pointer-events-none',
        ]"
        :style="{
          transform: `translate3d(${item.x}px, ${item.y}px, 0) translate(-50%, -50%)`,
        }"
        @click="emit('select-chapter', item.id)"
      >
        <span class="font-mono-tabular text-[11px] text-amber-400">{{
          item.index
        }}</span>
        <span class="font-medium tracking-wide">{{ item.label }}</span>
      </button>
    </div>

    <!-- Live Fil d'Ariane (Top-Left Spatial Breadcrumb) -->
    <nav
      v-if="!hudHidden"
      aria-label="Fil d'Ariane du parcours"
      class="fixed top-20 left-5 md:left-8 z-20 flex items-center gap-2 text-xs text-slate-400"
    >
      <button
        type="button"
        class="hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
        :class="activeChapter === 'overview' ? 'text-white font-medium' : ''"
        @click="emit('select-chapter', 'overview')"
      >
        Parcours
      </button>
      <template v-if="activeChapter !== 'overview'">
        <ChevronRight class="w-3.5 h-3.5 text-slate-600 shrink-0" />
        <span class="font-mono-tabular text-amber-400">{{
          currentStop.index
        }}</span>
        <span class="text-white font-medium whitespace-nowrap">{{
          currentStop.label
        }}</span>
      </template>
      <span aria-hidden="true" class="mx-1 text-slate-700">·</span>
      <span class="font-mono-tabular text-slate-500"
        >{{ progressPercent }}%</span
      >
    </nav>

    <!-- Poised Editorial Intro Lockup (Overview only, fades cleanly as soon as user starts scrolling) -->
    <section
      v-if="activeChapter === 'overview' && !hudHidden"
      class="pointer-events-none fixed top-28 left-5 md:left-8 z-20 max-w-xs sm:max-w-sm transition-opacity duration-200"
      aria-label="Présentation"
    >
      <div class="pointer-events-auto space-y-2.5">
        <p class="text-xs font-medium tracking-wide text-slate-400">
          {{ PROFILE.role }}
          <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
          <span class="font-mono-tabular text-slate-300"
            >{{ experienceYears }} ans d’expérience</span
          >
        </p>
        <h1
          class="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F6FA] leading-tight"
        >
          {{ PROFILE.headline }}
        </h1>
        <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Scrollez pour parcourir les chapitres en 3D, ou cliquez sur la
          sculpture et le sol pour interagir avec la scène.
        </p>
        <div class="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            :class="
              tourActive
                ? 'bg-amber-400/18 border-amber-400/60 text-amber-300 hover:bg-amber-400/25'
                : 'bg-[#0B0E17]/92 border-white/15 text-slate-100 hover:border-amber-400/50 hover:text-amber-300'
            "
            @click="emit('toggle-tour')"
          >
            <Square v-if="tourActive" class="w-3.5 h-3.5" />
            <Play v-else class="w-3.5 h-3.5" />
            <span>{{
              tourActive ? 'Arrêter la visite' : 'Visite guidée'
            }}</span>
          </button>
          <span
            class="inline-flex items-center gap-1.5 text-xs text-slate-400"
          >
            <Mouse class="w-3.5 h-3.5 text-amber-400" />
            <span>Molette pour naviguer</span>
          </span>
        </div>
      </div>
    </section>
  </main>
</template>
