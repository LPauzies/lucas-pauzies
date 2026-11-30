<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Compass, Play, Square } from 'lucide-vue-next';
import {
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
  exploded: number;
  finish: FinishId;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  hudHidden: boolean;
  tourActive: boolean;
}>();

const emit = defineEmits<{
  (e: 'select-chapter', id: NodeChapterId): void;
  (e: 'toggle-tour'): void;
  (e: 'user-interact'): void;
}>();

const canvasMountRef = ref<HTMLElement | null>(null);
const projectedLabels = ref<ProjectedNodeLabel[]>([]);
const webglUnavailable = ref(false);
const experienceYears = computeExperienceYears();

let sceneInstance: PortfolioScene | null = null;

onMounted(() => {
  if (!canvasMountRef.value) return;
  try {
    sceneInstance = new PortfolioScene(canvasMountRef.value, {
      onNodeHover: (id) => {
        if (id) soundEngine.playHover();
      },
      onNodeSelect: (id) => {
        emit('select-chapter', id);
      },
      onLabelsUpdate: (labels) => {
        projectedLabels.value = labels;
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
  sceneInstance?.dispose();
  sceneInstance = null;
});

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
  () => props.activeChapter,
  (val) => {
    if (val === 'overview') {
      sceneInstance?.focusNode(null);
    } else {
      sceneInstance?.focusNode(val);
    }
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
          la barre de navigation ou le dock ci-dessous pour explorer chaque
          chapitre du portfolio.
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
        class="pointer-events-auto absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs transition-opacity duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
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

    <!-- Poised Editorial Intro Lockup (Overview only, top-left — never occludes central 3D Core) -->
    <section
      v-if="activeChapter === 'overview' && !hudHidden"
      class="pointer-events-none fixed top-20 left-5 md:left-8 z-20 max-w-xs sm:max-w-sm transition-opacity duration-200"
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
          Cliquez sur un nœud orbital en 3D ou lancez la visite guidée pour
          explorer mon parcours.
        </p>
        <div class="pt-1 flex items-center gap-3">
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
          <span class="hidden sm:inline text-xs text-slate-500">
            Glisser pour orbiter · Molette pour zoomer
          </span>
        </div>
      </div>
    </section>
  </main>
</template>
