<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import {
  JOURNEY_STOPS,
  getCurrentSeason,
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
const exploded = ref(0.3);
const finish: FinishId = getCurrentSeason();
const cameraPreset = ref<CameraPresetId>('camp');
const cameraTrigger = ref(0);
const audioEnabled = ref(true);
const hudHidden = ref(false);
const contactOpen = ref(false);
const exploreMode = ref(false);

const activeNodeChapter = computed<NodeChapterId | null>(() =>
  exploreMode.value || activeChapter.value === 'overview'
    ? null
    : activeChapter.value
);

function selectChapter(id: ChapterId) {
  exploreMode.value = false;
  activeChapter.value = id;
  scrollTarget.value = getStopProgress(id);
  const idx = JOURNEY_STOPS.findIndex((s) => s.id === id);
  const noteFreq = idx > 0 ? 310 + idx * 42 : 293.66;
  soundEngine.playSelect(noteFreq);
}

function handleScrollStep(dir: -1 | 1) {
  if (exploreMode.value) return;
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

function handleScrollSync(progress: number) {
  scrollCurrent.value = progress;
}

function stepChapter(dir: -1 | 1) {
  exploreMode.value = false;
  const currentIndex = JOURNEY_STOPS.findIndex(
    (s) => s.id === activeChapter.value
  );
  const nextIndex =
    (currentIndex + dir + JOURNEY_STOPS.length) % JOURNEY_STOPS.length;
  selectChapter(JOURNEY_STOPS[nextIndex].id);
}

function selectCamera(presetId: CameraPresetId) {
  exploreMode.value = false;
  activeChapter.value = 'overview';
  cameraPreset.value = presetId;
  cameraTrigger.value++;
  soundEngine.playSelect(392);
}

function toggleAudio() {
  audioEnabled.value = soundEngine.toggle();
}

function toggleExploreMode() {
  exploreMode.value = !exploreMode.value;
  soundEngine.playSelect(exploreMode.value ? 392 : 310);
}

function handleKeyDown(event: KeyboardEvent) {
  const tag = (event.target as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (event.key === 'Escape') {
    if (contactOpen.value) {
      contactOpen.value = false;
    } else if (exploreMode.value) {
      exploreMode.value = false;
      soundEngine.playSelect(310);
    } else if (activeChapter.value !== 'overview') {
      selectChapter('overview');
    }
    return;
  }

  if (event.key.toLowerCase() === 'e' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    if (!contactOpen.value) {
      toggleExploreMode();
    }
    return;
  }

  if (event.key.toLowerCase() === 'h' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    hudHidden.value = !hudHidden.value;
    return;
  }

  // Let Free-Roam mode own movement keys (Arrow keys & ZQSD/WASD)
  if (exploreMode.value) return;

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
  soundEngine.initSeasonAudio(finish);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown);
  soundEngine.dispose();
});
</script>

<template>
  <div class="relative w-screen h-screen overflow-hidden bg-[#0C0A08] text-[#F5EFE4]">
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
      :explore-mode="exploreMode"
      @select-chapter="selectChapter"
      @scroll-step="handleScrollStep"
      @scroll-sync="handleScrollSync"
      @toggle-explore="toggleExploreMode"
    />

    <ChapterDrawer
      :chapter-id="activeNodeChapter"
      @close="selectChapter('overview')"
      @step="stepChapter"
      @open-contact="contactOpen = true"
    />

    <BottomDock
      v-if="!exploreMode"
      :active-chapter="activeChapter"
      :scroll-progress="scrollCurrent"
      :exploded="exploded"
      :camera-preset="cameraPreset"
      :audio-enabled="audioEnabled"
      :hud-hidden="hudHidden"
      :explore-mode="exploreMode"
      @select-chapter="selectChapter"
      @step-chapter="stepChapter"
      @update:exploded="exploded = $event"
      @select-camera="selectCamera"
      @toggle-audio="toggleAudio"
      @toggle-hud="hudHidden = !hudHidden"
      @toggle-explore="toggleExploreMode"
    />

    <ContactModal :open="contactOpen" @close="contactOpen = false" />
  </div>
</template>
