<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import {
  JOURNEY_STOPS,
  getStopProgress,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
  type NodeChapterId,
} from './data/portfolio';
import { soundEngine } from './audio/soundEngine';
import TopBar from './components/TopBar.vue';
import SceneViewport from './components/SceneViewport.vue';
import BottomDock from './components/BottomDock.vue';
import ChapterDrawer from './components/ChapterDrawer.vue';
import ContactModal from './components/ContactModal.vue';

const activeChapter = ref<ChapterId>('overview');
const scrollTarget = ref(0);
const scrollCurrent = ref(0);
const exploded = ref(0);
const finish = ref<FinishId>('obsidian-amber');
const cameraPreset = ref<CameraPresetId>('orbit');
const cameraTrigger = ref(0);
const audioEnabled = ref(false);
const hudHidden = ref(false);
const contactOpen = ref(false);
const tourActive = ref(false);

let tourRafId = 0;
let tourLastTime = 0;

const activeNodeChapter = computed<NodeChapterId | null>(() =>
  activeChapter.value === 'overview' ? null : activeChapter.value
);

function stopTour() {
  if (tourRafId) {
    cancelAnimationFrame(tourRafId);
    tourRafId = 0;
  }
  tourActive.value = false;
}

function selectChapter(id: ChapterId) {
  stopTour();
  activeChapter.value = id;
  scrollTarget.value = getStopProgress(id);
  const idx = JOURNEY_STOPS.findIndex((s) => s.id === id);
  const noteFreq = idx > 0 ? 310 + idx * 42 : 293.66;
  soundEngine.playSelect(noteFreq);
}

function handleScrollStep(dir: -1 | 1) {
  stopTour();
  const currentIndex = JOURNEY_STOPS.findIndex(
    (s) => s.id === activeChapter.value
  );
  const nextIndex = Math.max(
    0,
    Math.min(JOURNEY_STOPS.length - 1, currentIndex + dir)
  );
  if (nextIndex !== currentIndex) {
    selectChapter(JOURNEY_STOPS[nextIndex].id);
  }
}

function handleScrollSync(progress: number, syncedChapter: ChapterId) {
  scrollCurrent.value = progress;
  if (tourActive.value && syncedChapter !== activeChapter.value) {
    activeChapter.value = syncedChapter;
    const idx = JOURNEY_STOPS.findIndex((s) => s.id === syncedChapter);
    if (idx > 0) {
      soundEngine.playSelect(310 + idx * 42);
    }
  }
}

function stepChapter(dir: -1 | 1) {
  stopTour();
  const currentIndex = JOURNEY_STOPS.findIndex(
    (s) => s.id === activeChapter.value
  );
  const nextIndex =
    (currentIndex + dir + JOURNEY_STOPS.length) % JOURNEY_STOPS.length;
  selectChapter(JOURNEY_STOPS[nextIndex].id);
}

function selectFinish(id: FinishId) {
  finish.value = id;
  soundEngine.playSelect(493.88);
}

function selectCamera(presetId: CameraPresetId) {
  stopTour();
  activeChapter.value = 'overview';
  cameraPreset.value = presetId;
  cameraTrigger.value++;
  soundEngine.playSelect(392);
}

function toggleAudio() {
  audioEnabled.value = soundEngine.toggle();
}

function toggleTour() {
  if (tourActive.value) {
    stopTour();
    return;
  }
  tourActive.value = true;
  if (scrollTarget.value >= 0.98) {
    scrollTarget.value = 0;
  }
  tourLastTime = performance.now();
  soundEngine.playSelect(349.23);

  const advanceTour = (now: number) => {
    if (!tourActive.value) return;
    const dt = Math.min((now - tourLastTime) / 1000, 0.1);
    tourLastTime = now;
    const next = scrollTarget.value + dt * 0.032;
    if (next >= 1) {
      scrollTarget.value = 1;
      stopTour();
      return;
    }
    scrollTarget.value = next;
    tourRafId = requestAnimationFrame(advanceTour);
  };
  tourRafId = requestAnimationFrame(advanceTour);
}

function handleKeyDown(event: KeyboardEvent) {
  const tag = (event.target as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (event.key === 'Escape') {
    if (contactOpen.value) {
      contactOpen.value = false;
    } else if (activeChapter.value !== 'overview') {
      selectChapter('overview');
    }
    return;
  }

  if (event.key.toLowerCase() === 'h') {
    hudHidden.value = !hudHidden.value;
    return;
  }

  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    stepChapter(1);
    return;
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    stepChapter(-1);
    return;
  }

  const digit = Number(event.key);
  if (digit >= 0 && digit < JOURNEY_STOPS.length) {
    selectChapter(JOURNEY_STOPS[digit].id);
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onBeforeUnmount(() => {
  stopTour();
  window.removeEventListener('keydown', handleKeyDown);
  soundEngine.dispose();
});
</script>

<template>
  <div class="relative w-screen h-screen overflow-hidden bg-[#07090F] text-[#F4F6FA]">
    <TopBar
      :active-chapter="activeChapter"
      @select-chapter="selectChapter"
      @open-contact="contactOpen = true"
    />

    <SceneViewport
      :active-chapter="activeChapter"
      :scroll-target="scrollTarget"
      :scroll-current="scrollCurrent"
      :exploded="exploded"
      :finish="finish"
      :camera-preset="cameraPreset"
      :camera-trigger="cameraTrigger"
      :hud-hidden="hudHidden"
      :tour-active="tourActive"
      @select-chapter="selectChapter"
      @scroll-step="handleScrollStep"
      @scroll-sync="handleScrollSync"
      @toggle-tour="toggleTour"
      @user-interact="stopTour"
    />

    <ChapterDrawer
      :chapter-id="activeNodeChapter"
      @close="selectChapter('overview')"
      @step="stepChapter"
      @open-contact="contactOpen = true"
    />

    <BottomDock
      :active-chapter="activeChapter"
      :scroll-progress="scrollCurrent"
      :exploded="exploded"
      :finish="finish"
      :camera-preset="cameraPreset"
      :audio-enabled="audioEnabled"
      :hud-hidden="hudHidden"
      @select-chapter="selectChapter"
      @step-chapter="stepChapter"
      @update:exploded="exploded = $event"
      @select-finish="selectFinish"
      @select-camera="selectCamera"
      @toggle-audio="toggleAudio"
      @toggle-hud="hudHidden = !hudHidden"
    />

    <ContactModal :open="contactOpen" @close="contactOpen = false" />
  </div>
</template>
