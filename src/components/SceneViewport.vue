<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { ChevronRight, Compass, Mouse, Play, Square } from 'lucide-vue-next';
import {
  computeExperienceYears,
  usePortfolioData,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import { useI18n } from '../i18n';
import { PortfolioScene } from '../three/PortfolioScene';
import type { ProjectedNodeLabel } from '../three/cinematicStage';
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

const { ui, format } = useI18n();
const { profile, nodes, journeyStops } = usePortfolioData();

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
    journeyStops.value.find((s) => s.id === props.activeChapter) ??
    journeyStops.value[0]
);

const localizedProjectedLabels = computed(() =>
  projectedLabels.value.map((lbl) => {
    const node = nodes.value.find((n) => n.id === lbl.id);
    return {
      ...lbl,
      label: node?.shortLabel ?? lbl.label,
      landmarkName: node?.landmarkName ?? lbl.landmarkName,
    };
  })
);

const progressPercent = computed(() =>
  Math.round(Math.min(100, Math.max(0, props.scrollCurrent * 100)))
);

/**
 * Intercepts wheel events to snap cleanly chapter-by-chapter with trackpad
 * inertia protection, while preserving native scroll inside the dossier panel.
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
        soundEngine.playSelect(392.0);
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
  <main class="relative w-full h-full overflow-hidden bg-[#0C0A08]">
    <!-- Dedicated isolated WebGL canvas container -->
    <div
      ref="canvasMountRef"
      class="absolute inset-0 w-full h-full"
      :aria-label="ui.viewport.canvasAria"
    />

    <!-- Graceful fallback if WebGL is unavailable or context is lost -->
    <div
      v-if="webglUnavailable"
      class="absolute inset-0 z-10 flex items-center justify-center p-8 bg-[#0C0A08]"
    >
      <div class="max-w-md text-center space-y-3">
        <Compass class="w-10 h-10 mx-auto text-[#D6AE66]" />
        <h1 class="font-display text-2xl font-semibold text-[#F5EFE4]">
          {{ profile.name }}
        </h1>
        <p class="text-sm text-[#B5A998] leading-relaxed">
          {{ ui.viewport.webglFallback }}
        </p>
      </div>
    </div>

    <!-- Spatial Focal Landmark Callout -->
    <div
      v-if="!webglUnavailable && !hudHidden"
      class="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <button
        v-for="item in localizedProjectedLabels"
        :key="item.id"
        type="button"
        class="pointer-events-auto absolute top-0 left-0 flex items-center gap-2 px-3 py-1 rounded-md border text-xs transition-opacity duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
        :class="[
          item.isActive
            ? 'bg-[#120E0B]/95 border-[#D6AE66]/85 text-[#F2D59B] shadow-lg'
            : item.isHovered
              ? 'bg-[#120E0B]/94 border-[#C8A464]/55 text-[#F5EFE4]'
              : 'bg-[#120E0B]/82 border-[#C8A464]/25 text-[#D8CFC2] hover:border-[#C8A464]/55 hover:text-[#F5EFE4]',
          item.visible ? 'opacity-100' : 'opacity-0 pointer-events-none',
        ]"
        :style="{
          transform: `translate3d(${item.x}px, ${item.y}px, 0) translate(-50%, -50%)`,
        }"
        @click="emit('select-chapter', item.id)"
      >
        <span class="font-mono-tabular text-[11px] text-[#D6AE66]">{{
          item.index
        }}</span>
        <span class="font-display font-medium tracking-wide">{{
          item.label
        }}</span>
      </button>
    </div>

    <!-- Live Fil d'Ariane (Top-Left Spatial Breadcrumb) -->
    <nav
      v-if="!hudHidden"
      :aria-label="ui.viewport.breadcrumbAria"
      class="fixed top-20 left-5 md:left-8 z-20 flex items-center gap-2 text-xs text-[#D5C9B6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
    >
      <button
        type="button"
        class="hover:text-[#F5EFE4] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm"
        :class="activeChapter === 'overview' ? 'text-[#F5EFE4] font-medium' : ''"
        @click="emit('select-chapter', 'overview')"
      >
        {{ ui.viewport.breadcrumbRoot }}
      </button>
      <template v-if="activeChapter !== 'overview'">
        <ChevronRight class="w-3.5 h-3.5 text-[#9C8D78] shrink-0" />
        <span class="font-mono-tabular text-[#E5C483]">{{
          currentStop.index
        }}</span>
        <span class="font-display text-[#F5EFE4] font-medium whitespace-nowrap">{{
          currentStop.label
        }}</span>
      </template>
      <span aria-hidden="true" class="mx-1 text-[#8C7D68]">·</span>
      <span class="font-mono-tabular text-[#C8B9A4]"
        >{{ progressPercent }}%</span
      >
    </nav>

    <!-- Poised Editorial Intro Lockup (Overview only) -->
    <section
      v-if="activeChapter === 'overview' && !hudHidden"
      class="pointer-events-none fixed top-28 left-5 md:left-8 z-20 max-w-xs sm:max-w-sm transition-opacity duration-200"
      :aria-label="ui.viewport.introAria"
    >
      <div class="pointer-events-auto space-y-2.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
        <p class="text-xs font-medium tracking-wide text-[#EFE2CE]">
          {{ profile.role }}
          <span aria-hidden="true" class="mx-1.5 text-[#B8A181]">·</span>
          <span class="font-mono-tabular text-[#F2D18B]">{{
            format(ui.viewport.yearsExperience, { years: experienceYears })
          }}</span>
        </p>
        <h1
          class="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#FBF6EC] leading-tight"
        >
          {{ profile.headline }}
        </h1>
        <p class="text-xs sm:text-sm text-[#EDE3D4] leading-relaxed">
          {{ ui.viewport.introHint }}
        </p>
        <div class="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
            :class="
              tourActive
                ? 'bg-[#D6AE66]/25 border-[#D6AE66]/75 text-[#F5DDA8] hover:bg-[#D6AE66]/32'
                : 'bg-[#120E0B]/92 border-[#C8A464]/35 text-[#F5EFE4] hover:border-[#D6AE66]/65 hover:text-[#F2D59B]'
            "
            @click="emit('toggle-tour')"
          >
            <Square v-if="tourActive" class="w-3.5 h-3.5" />
            <Play v-else class="w-3.5 h-3.5" />
            <span>{{
              tourActive ? ui.viewport.stopTour : ui.viewport.startTour
            }}</span>
          </button>
          <span
            class="inline-flex items-center gap-1.5 text-xs text-[#E3D5C0]"
          >
            <Mouse class="w-3.5 h-3.5 text-[#D6AE66]" />
            <span>{{ ui.viewport.scrollHint }}</span>
          </span>
        </div>
      </div>
    </section>
  </main>
</template>
