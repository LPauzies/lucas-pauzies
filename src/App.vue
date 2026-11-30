<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import {
  PORTFOLIO_NODES,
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
const exploded = ref(0);
const finish = ref<FinishId>('obsidian-amber');
const cameraPreset = ref<CameraPresetId>('orbit');
const cameraTrigger = ref(0);
const audioEnabled = ref(false);
const hudHidden = ref(false);
const contactOpen = ref(false);
const tourActive = ref(false);

let tourTimerId: number | null = null;

const activeNodeChapter = computed<NodeChapterId | null>(() =>
  activeChapter.value === 'overview' ? null : activeChapter.value
);

function stopTour() {
  if (tourTimerId !== null) {
    window.clearInterval(tourTimerId);
    tourTimerId = null;
  }
  tourActive.value = false;
}

function selectChapter(id: ChapterId) {
  stopTour();
  activeChapter.value = id;
  const idx = PORTFOLIO_NODES.findIndex((n) => n.id === id);
  const noteFreq = idx >= 0 ? 330 + idx * 44 : 293.66;
  soundEngine.playSelect(noteFreq);
}

function stepChapter(dir: -1 | 1) {
  stopTour();
  const currentIndex = PORTFOLIO_NODES.findIndex(
    (n) => n.id === activeChapter.value
  );
  if (currentIndex === -1) {
    selectChapter(dir === 1 ? PORTFOLIO_NODES[0].id : PORTFOLIO_NODES[PORTFOLIO_NODES.length - 1].id);
    return;
  }
  const nextIndex =
    (currentIndex + dir + PORTFOLIO_NODES.length) % PORTFOLIO_NODES.length;
  selectChapter(PORTFOLIO_NODES[nextIndex].id);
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
  let stepIndex = 0;
  activeChapter.value = PORTFOLIO_NODES[stepIndex].id;
  soundEngine.playSelect(349.23);

  tourTimerId = window.setInterval(() => {
    stepIndex = (stepIndex + 1) % PORTFOLIO_NODES.length;
    activeChapter.value = PORTFOLIO_NODES[stepIndex].id;
    soundEngine.playSelect(330 + stepIndex * 44);
  }, 5500);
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

  if (event.key === 'ArrowRight') {
    stepChapter(1);
    return;
  }
  if (event.key === 'ArrowLeft') {
    stepChapter(-1);
    return;
  }
  if (event.key === '0') {
    selectChapter('overview');
    return;
  }

  const digit = Number(event.key);
  if (digit >= 1 && digit <= PORTFOLIO_NODES.length) {
    selectChapter(PORTFOLIO_NODES[digit - 1].id);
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
      :exploded="exploded"
      :finish="finish"
      :camera-preset="cameraPreset"
      :camera-trigger="cameraTrigger"
      :hud-hidden="hudHidden"
      :tour-active="tourActive"
      @select-chapter="selectChapter"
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
