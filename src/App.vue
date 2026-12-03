<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  JOURNEY_STOPS,
  getChapterFromHash,
  getCurrentSeason,
  getHashForChapter,
  getStopProgress,
  syncDynamicSeo,
  usePortfolioData,
  type CameraPresetId,
  type ChapterId,
  type FinishId,
  type NodeChapterId,
} from './data/portfolio';
import { currentLocale } from './i18n';
import { soundEngine } from './audio/soundEngine';
import TopBar from './components/TopBar.vue';
import SceneViewport from './components/SceneViewport.vue';
import BottomDock from './components/BottomDock.vue';
import ChapterDrawer from './components/ChapterDrawer.vue';
import ContactModal from './components/ContactModal.vue';

const {
  profile,
  experiences,
  skillGroups,
  education,
  projects,
  languages,
} = usePortfolioData();

const initialChapter: ChapterId =
  typeof window !== 'undefined' ? getChapterFromHash(window.location.hash) : 'overview';

const activeChapter = ref<ChapterId>(initialChapter);
const scrollTarget = ref(getStopProgress(initialChapter));
const scrollCurrent = ref(getStopProgress(initialChapter));
const finish: FinishId = getCurrentSeason();
const cameraPreset = ref<CameraPresetId>('camp');
const cameraTrigger = ref(0);
const audioEnabled = ref(true);
const hudHidden = ref(true);
const contactOpen = ref(false);
const exploreMode = ref(false);
const exploreNearbyNode = ref<NodeChapterId | null>(null);
const dismissedExploreNode = ref<NodeChapterId | null>(null);

const activeNodeChapter = computed<NodeChapterId | null>(() => {
  if (exploreMode.value) {
    return exploreNearbyNode.value &&
      exploreNearbyNode.value !== dismissedExploreNode.value
      ? exploreNearbyNode.value
      : null;
  }
  return activeChapter.value === 'overview' ? null : activeChapter.value;
});

function syncUrlHash(chapter: ChapterId) {
  if (typeof window === 'undefined') return;
  try {
    const targetHash = getHashForChapter(chapter);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search + targetHash
      );
    }
  } catch {
    // Ignore history restrictions in sandboxed iframes
  }
}

watch(
  () => activeNodeChapter.value ?? 'overview',
  (chapter) => {
    syncDynamicSeo(currentLocale.value, chapter);
  },
  { immediate: true }
);

function handleHashChange() {
  const next = getChapterFromHash(window.location.hash);
  if (next !== activeChapter.value) {
    exploreMode.value = false;
    exploreNearbyNode.value = null;
    dismissedExploreNode.value = null;
    activeChapter.value = next;
    scrollTarget.value = getStopProgress(next);
  }
}

function handleExploreProximity(id: NodeChapterId | null) {
  const prev = exploreNearbyNode.value;
  exploreNearbyNode.value = id;
  if (id !== dismissedExploreNode.value) {
    dismissedExploreNode.value = null;
  }
  if (id && id !== prev && exploreMode.value) {
    soundEngine.playHover();
  }
}

function handleDrawerClose() {
  if (exploreMode.value) {
    dismissedExploreNode.value = exploreNearbyNode.value;
    return;
  }
  selectChapter('overview');
}

function selectChapter(id: ChapterId) {
  if (exploreMode.value && id === exploreNearbyNode.value) {
    dismissedExploreNode.value = null;
    soundEngine.playSelect(392);
    return;
  }
  exploreMode.value = false;
  exploreNearbyNode.value = null;
  dismissedExploreNode.value = null;
  activeChapter.value = id;
  scrollTarget.value = getStopProgress(id);
  syncUrlHash(id);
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
  syncUrlHash('overview');
  cameraPreset.value = presetId;
  cameraTrigger.value++;
  soundEngine.playSelect(392);
}

function toggleAudio() {
  audioEnabled.value = soundEngine.toggle();
}

function toggleExploreMode() {
  exploreMode.value = !exploreMode.value;
  if (!exploreMode.value) {
    exploreNearbyNode.value = null;
    dismissedExploreNode.value = null;
  }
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
      exploreNearbyNode.value = null;
      dismissedExploreNode.value = null;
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
  window.addEventListener('hashchange', handleHashChange);
  soundEngine.initSeasonAudio(finish);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown);
  window.removeEventListener('hashchange', handleHashChange);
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

    <main class="relative w-full h-full">
      <SceneViewport
        :active-chapter="activeChapter"
        :scroll-target="scrollTarget"
        :scroll-current="scrollCurrent"
        :finish="finish"
        :camera-preset="cameraPreset"
        :camera-trigger="cameraTrigger"
        :explore-mode="exploreMode"
        :explore-nearby-node="exploreNearbyNode"
        @select-chapter="selectChapter"
        @scroll-step="handleScrollStep"
        @scroll-sync="handleScrollSync"
        @toggle-explore="toggleExploreMode"
        @explore-proximity="handleExploreProximity"
      />

      <!-- Accessible & Search-Engine Indexable Portfolio Summary (complements the 3D WebGL canvas) -->
      <section class="sr-only" aria-label="Portfolio index">
        <h2>{{ profile.name }} — {{ profile.role }}</h2>
        <p>{{ profile.bio }}</p>
        <h3>{{ profile.expertiseTitle }}</h3>
        <ul>
          <li v-for="item in profile.expertise" :key="item.title">
            <strong>{{ item.title }}</strong>: {{ item.description }}
          </li>
        </ul>
        <h3>Experiences</h3>
        <ul>
          <li v-for="exp in experiences" :key="exp.id">
            <strong>{{ exp.role }}</strong> — {{ exp.company }} ({{ exp.period }}, {{ exp.location }}): {{ exp.summary }}
          </li>
        </ul>
        <h3>Skills</h3>
        <ul>
          <li v-for="group in skillGroups" :key="group.id">
            <strong>{{ group.category }}</strong>:
            {{ group.items.map((s) => s.name).join(', ') }}
          </li>
        </ul>
        <h3>Education</h3>
        <ul>
          <li v-for="edu in education" :key="edu.id">
            <strong>{{ edu.degree }}</strong> — {{ edu.institution }} ({{ edu.period }})
          </li>
        </ul>
        <h3>Projects</h3>
        <ul>
          <li v-for="proj in projects" :key="proj.id">
            <strong>{{ proj.title }}</strong> ({{ proj.category }}): {{ proj.description }}
            <a
              v-for="link in proj.links"
              :key="link.url"
              :href="link.url"
              rel="noopener noreferrer"
            >
              {{ proj.title }} — {{ link.label }}
            </a>
          </li>
        </ul>
        <h3>Languages</h3>
        <ul>
          <li v-for="lang in languages" :key="lang.name">
            {{ lang.name }}: {{ lang.level }}
          </li>
        </ul>
        <nav aria-label="External profiles">
          <a :href="profile.githubUrl" rel="noopener noreferrer me">GitHub — {{ profile.name }}</a>
          <a :href="profile.linkedinUrl" rel="noopener noreferrer me">LinkedIn — {{ profile.name }}</a>
          <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        </nav>
      </section>
    </main>

    <ChapterDrawer
      :chapter-id="activeNodeChapter"
      :explore-mode="exploreMode"
      :controls-hidden="hudHidden"
      @close="handleDrawerClose"
      @step="stepChapter"
      @open-contact="contactOpen = true"
    />

    <BottomDock
      v-if="!exploreMode"
      :active-chapter="activeChapter"
      :scroll-progress="scrollCurrent"
      :camera-preset="cameraPreset"
      :audio-enabled="audioEnabled"
      :hud-hidden="hudHidden"
      :explore-mode="exploreMode"
      @select-chapter="selectChapter"
      @step-chapter="stepChapter"
      @select-camera="selectCamera"
      @toggle-audio="toggleAudio"
      @toggle-hud="hudHidden = !hudHidden"
      @toggle-explore="toggleExploreMode"
    />

    <ContactModal :open="contactOpen" @close="contactOpen = false" />
  </div>
</template>
