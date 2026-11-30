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
  usePortfolioData,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
} from '../data/portfolio';
import { useI18n } from '../i18n';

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

const { ui, format } = useI18n();
const { journeyStops, finishes, cameraPresets } = usePortfolioData();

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
      class="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120E0B]/95 border border-[#C8A464]/28 text-[11px] font-medium text-[#D8CFC2] hover:text-[#F5EFE4] hover:border-[#D6AE66]/55 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
      :aria-expanded="!hudHidden"
      :aria-label="ui.dock.toggleControlsAria"
      @click="emit('toggle-hud')"
    >
      <ChevronUp v-if="hudHidden" class="w-3.5 h-3.5 text-[#D6AE66]" />
      <ChevronDown v-else class="w-3.5 h-3.5 text-[#A59887]" />
      <span>{{ hudHidden ? ui.dock.showControls : ui.dock.hideControls }}</span>
    </button>

    <!-- Unified Bottom Control Dock -->
    <div
      class="pointer-events-auto w-full rounded-xl bg-[#120E0B]/95 border border-[#C8A464]/28 shadow-2xl transition-all duration-200 overflow-hidden"
      :class="
        hudHidden
          ? 'translate-y-[120%] opacity-0 pointer-events-none max-h-0 border-transparent'
          : 'translate-y-0 opacity-100 max-h-72'
      "
    >
      <!-- Row 1: Interactive Fil d'Ariane Timeline with Live Scroll Progress Track -->
      <div class="px-4 pt-3 pb-2.5 border-b border-[#C8A464]/16">
        <div class="flex items-center justify-between gap-3">
          <div class="relative flex-1 overflow-x-auto pb-0.5">
            <div
              class="hidden md:block absolute left-4 right-4 top-[11px] h-[2px] bg-[#C8A464]/18 rounded-full pointer-events-none"
              aria-hidden="true"
            >
              <div
                class="h-full bg-[#D6AE66] rounded-full origin-left"
                :style="{
                  transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
                }"
              />
            </div>

            <ol
              class="relative flex items-center justify-between gap-1.5 min-w-[620px]"
              :aria-label="ui.dock.timelineAria"
            >
              <li
                v-for="stop in journeyStops"
                :key="stop.id"
                class="flex flex-col items-center"
              >
                <button
                  type="button"
                  class="group flex flex-col items-center gap-1 px-1.5 py-0.5 rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
                  :aria-current="activeChapter === stop.id ? 'step' : undefined"
                  @click="emit('select-chapter', stop.id)"
                >
                  <span
                    class="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-transform duration-150"
                    :class="
                      activeChapter === stop.id
                        ? 'bg-[#D6AE66] border-[#F7DFB0] scale-125'
                        : isPassed(stop.progress)
                          ? 'bg-[#120E0B] border-[#D6AE66]'
                          : 'bg-[#120E0B] border-[#665949] group-hover:border-[#BFA98A]'
                    "
                  />
                  <span
                    class="text-[11px] font-medium transition-colors"
                    :class="
                      activeChapter === stop.id
                        ? 'text-[#F2D59B] font-semibold'
                        : isPassed(stop.progress)
                          ? 'text-[#DFD5C6] group-hover:text-[#F5EFE4]'
                          : 'text-[#8E8170] group-hover:text-[#DFD5C6]'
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
            class="hidden sm:flex items-center gap-1 shrink-0 pl-2.5 border-l border-[#C8A464]/16"
          >
            <button
              type="button"
              :aria-label="ui.dock.prevStepAria"
              class="p-1.5 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
              @click="emit('step-chapter', -1)"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            <button
              type="button"
              :aria-label="ui.dock.nextStepAria"
              class="p-1.5 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
              @click="emit('step-chapter', 1)"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Row 2: Spatial Controls (Intensity | Atmosphere | Camera | Audio) -->
      <div
        class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5 text-xs"
      >
        <label class="flex items-center gap-2.5 min-w-[175px] flex-1 max-w-[235px]">
          <Layers class="w-3.5 h-3.5 text-[#D6AE66] shrink-0" />
          <span class="text-[#D8CFC2] font-medium whitespace-nowrap shrink-0">{{
            ui.dock.intensityLabel
          }}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            :value="exploded"
            class="spatial-slider flex-1"
            :aria-label="ui.dock.intensityAria"
            @input="onSliderInput"
          />
          <span
            class="font-mono-tabular text-[11px] text-[#A59887] w-8 text-right shrink-0"
          >
            {{ Math.round(exploded * 100) }}%
          </span>
        </label>

        <!-- Atmospheres -->
        <div class="flex items-center gap-2 shrink-0">
          <span class="hidden lg:inline text-[#A59887] whitespace-nowrap">{{
            ui.dock.atmosphereLabel
          }}</span>
          <div class="flex items-center gap-1.5">
            <button
              v-for="item in finishes"
              :key="item.id"
              type="button"
              :title="item.label"
              :aria-label="format(ui.dock.atmosphereAria, { label: item.label })"
              class="w-6 h-6 rounded-full p-0.5 border transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
              :class="
                finish === item.id
                  ? 'border-[#D6AE66] scale-110'
                  : 'border-[#C8A464]/30 hover:border-[#E5C483]'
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
            class="w-3.5 h-3.5 text-[#A59887] mr-1 hidden sm:block shrink-0"
          />
          <button
            v-for="preset in cameraPresets"
            :key="preset.id"
            type="button"
            class="px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
            :class="
              cameraPreset === preset.id && activeChapter === 'overview'
                ? 'bg-[#C8A464]/20 text-[#F5EFE4]'
                : 'text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/10'
            "
            @click="emit('select-camera', preset.id)"
          >
            {{ preset.label }}
          </button>
        </div>

        <!-- Audio Toggle -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
          :class="
            audioEnabled
              ? 'bg-[#D6AE66]/18 border-[#D6AE66]/55 text-[#F2D59B]'
              : 'bg-transparent border-[#C8A464]/25 text-[#B5A998] hover:text-[#F5EFE4] hover:border-[#C8A464]/45'
          "
          :aria-pressed="audioEnabled"
          @click="emit('toggle-audio')"
        >
          <Volume2 v-if="audioEnabled" class="w-3.5 h-3.5" />
          <VolumeX v-else class="w-3.5 h-3.5" />
          <span>{{ audioEnabled ? ui.dock.audioActive : ui.dock.audioInactive }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
