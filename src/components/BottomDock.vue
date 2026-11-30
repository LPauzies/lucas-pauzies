<script setup lang="ts">
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-vue-next';
import {
  CAMERA_PRESETS,
  FINISHES,
  JOURNEY_STOPS,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
} from '../data/portfolio';

const props = defineProps<{
  activeChapter: ChapterId;
  scrollProgress: number;
  exploded: number;
  finish: FinishId;
  cameraPreset: CameraPresetId;
  audioEnabled: boolean;
  hudHidden: boolean;
}>();

const emit = defineEmits<{
  (e: 'select-chapter', id: ChapterId): void;
  (e: 'step-chapter', dir: -1 | 1): void;
  (e: 'update:exploded', value: number): void;
  (e: 'select-finish', id: FinishId): void;
  (e: 'select-camera', id: CameraPresetId): void;
  (e: 'toggle-audio'): void;
  (e: 'toggle-hud'): void;
}>();

function onSliderInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit('update:exploded', Number(target.value));
}

function isPassed(stopProgress: number): boolean {
  return props.scrollProgress >= stopProgress - 0.025;
}
</script>

<template>
  <div
    class="fixed bottom-4 left-1/2 z-30 w-[min(980px,95vw)] -translate-x-1/2 flex flex-col items-center pointer-events-none"
  >
    <!-- Collapsible Zen Mode Toggle Tab -->
    <button
      type="button"
      class="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0E17]/94 border border-white/12 text-[11px] font-medium text-slate-300 hover:text-white hover:border-white/25 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      :aria-expanded="!hudHidden"
      aria-label="Afficher ou masquer la barre de contrôle 3D (touche H)"
      @click="emit('toggle-hud')"
    >
      <ChevronUp v-if="hudHidden" class="w-3.5 h-3.5 text-amber-400" />
      <ChevronDown v-else class="w-3.5 h-3.5 text-slate-400" />
      <span>{{
        hudHidden ? 'Afficher les contrôles (H)' : 'Masquer les contrôles (H)'
      }}</span>
    </button>

    <!-- Unified Bottom Control Dock (Zero backdrop-filter over WebGL) -->
    <div
      class="pointer-events-auto w-full rounded-2xl bg-[#0B0E17]/95 border border-white/12 shadow-2xl transition-all duration-200 overflow-hidden"
      :class="
        hudHidden
          ? 'translate-y-[120%] opacity-0 pointer-events-none max-h-0 border-transparent'
          : 'translate-y-0 opacity-100 max-h-72'
      "
    >
      <!-- Row 1: Interactive Fil d'Ariane Timeline with Live Scroll Progress Track -->
      <div class="px-4 pt-3 pb-2.5 border-b border-white/8">
        <div class="flex items-center justify-between gap-3">
          <div class="relative flex-1 overflow-x-auto pb-0.5">
            <!-- Continuous Background Rail + Live Luminous Fill -->
            <div
              class="hidden md:block absolute left-4 right-4 top-[11px] h-[2px] bg-white/10 rounded-full pointer-events-none"
              aria-hidden="true"
            >
              <div
                class="h-full bg-amber-400 rounded-full origin-left"
                :style="{
                  transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
                }"
              />
            </div>

            <!-- Breadcrumb Milestones -->
            <ol
              class="relative flex items-center justify-between gap-1.5 min-w-[620px]"
              aria-label="Fil d'Ariane interactif des chapitres"
            >
              <li
                v-for="stop in JOURNEY_STOPS"
                :key="stop.id"
                class="flex flex-col items-center"
              >
                <button
                  type="button"
                  class="group flex flex-col items-center gap-1 px-1.5 py-0.5 rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  :aria-current="activeChapter === stop.id ? 'step' : undefined"
                  @click="emit('select-chapter', stop.id)"
                >
                  <!-- Milestone Marker -->
                  <span
                    class="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-transform duration-150"
                    :class="
                      activeChapter === stop.id
                        ? 'bg-amber-400 border-amber-200 scale-125'
                        : isPassed(stop.progress)
                          ? 'bg-[#0B0E17] border-amber-400'
                          : 'bg-[#0B0E17] border-slate-600 group-hover:border-slate-300'
                    "
                  />
                  <!-- Milestone Label -->
                  <span
                    class="text-[11px] font-medium transition-colors"
                    :class="
                      activeChapter === stop.id
                        ? 'text-amber-300 font-semibold'
                        : isPassed(stop.progress)
                          ? 'text-slate-200 group-hover:text-white'
                          : 'text-slate-500 group-hover:text-slate-200'
                    "
                  >
                    {{ stop.label }}
                  </span>
                </button>
              </li>
            </ol>
          </div>

          <!-- Prev / Next Quick Stepper -->
          <div
            class="hidden sm:flex items-center gap-1 shrink-0 pl-2.5 border-l border-white/8"
          >
            <button
              type="button"
              aria-label="Étape précédente"
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              @click="emit('step-chapter', -1)"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Étape suivante"
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              @click="emit('step-chapter', 1)"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Row 2: Spatial 3D Controls (Exploded Slider | Finishes | Camera | Audio) -->
      <div
        class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5 text-xs"
      >
        <!-- Exploded Architecture Slider -->
        <label class="flex items-center gap-2.5 min-w-[180px] flex-1 max-w-[240px]">
          <Layers class="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span class="text-slate-300 font-medium whitespace-nowrap shrink-0"
            >Vue éclatée</span
          >
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            :value="exploded"
            class="spatial-slider flex-1"
            aria-label="Niveau de vue éclatée du cœur 3D"
            @input="onSliderInput"
          />
          <span
            class="font-mono-tabular text-[11px] text-slate-400 w-8 text-right shrink-0"
          >
            {{ Math.round(exploded * 100) }}%
          </span>
        </label>

        <!-- Material Finishes -->
        <div class="flex items-center gap-2 shrink-0">
          <span class="hidden lg:inline text-slate-400 whitespace-nowrap"
            >Finition</span
          >
          <div class="flex items-center gap-1.5">
            <button
              v-for="item in FINISHES"
              :key="item.id"
              type="button"
              :title="item.label"
              :aria-label="`Finition ${item.label}`"
              class="w-6 h-6 rounded-full p-0.5 border transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              :class="
                finish === item.id
                  ? 'border-amber-400 scale-110'
                  : 'border-white/20 hover:border-white/50'
              "
              @click="emit('select-finish', item.id)"
            >
              <span
                class="block w-full h-full rounded-full"
                :style="{
                  background: `linear-gradient(135deg, ${item.swatchPrimary} 48%, ${item.swatchAccent} 52%)`,
                }"
              />
            </button>
          </div>
        </div>

        <!-- Camera Presets -->
        <div class="flex items-center gap-1 shrink-0">
          <Camera
            class="w-3.5 h-3.5 text-slate-400 mr-1 hidden sm:block shrink-0"
          />
          <button
            v-for="preset in CAMERA_PRESETS"
            :key="preset.id"
            type="button"
            class="px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            :class="
              cameraPreset === preset.id && activeChapter === 'overview'
                ? 'bg-white/14 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/8'
            "
            @click="emit('select-camera', preset.id)"
          >
            {{ preset.label }}
          </button>
        </div>

        <!-- Procedural Audio Toggle -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          :class="
            audioEnabled
              ? 'bg-amber-400/14 border-amber-400/45 text-amber-300'
              : 'bg-transparent border-white/12 text-slate-400 hover:text-white hover:border-white/25'
          "
          :aria-pressed="audioEnabled"
          @click="emit('toggle-audio')"
        >
          <Volume2 v-if="audioEnabled" class="w-3.5 h-3.5" />
          <VolumeX v-else class="w-3.5 h-3.5" />
          <span>{{ audioEnabled ? 'Audio actif' : 'Audio' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
