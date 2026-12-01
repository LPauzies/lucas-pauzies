<script setup lang="ts">
import { computed } from 'vue';
import {
  usePortfolioData,
  type ChapterId,
  type NodeChapterId,
} from '../data/portfolio';
import { useI18n } from '../i18n';

defineProps<{
  activeChapter: ChapterId;
}>();

const emit = defineEmits<{
  (e: 'select-chapter', id: ChapterId): void;
  (e: 'open-contact'): void;
}>();

const { locale, ui, toggleLocale } = useI18n();
const { profile, nodes } = usePortfolioData();

const TOP_NAV_IDS: NodeChapterId[] = [
  'me',
  'experiences',
  'skills',
  'education',
  'projects',
  'hobbies',
];

const navItems = computed(() =>
  TOP_NAV_IDS.map((id) => {
    const node = nodes.value.find((n) => n.id === id);
    return { id, label: node?.shortLabel ?? id };
  })
);
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-30 h-16 px-5 md:px-8 flex items-center justify-between gap-6 bg-[#0E0B09]/92 border-b border-[#C8A464]/20"
  >
    <!-- Zone 1: Single-element Brand Wordmark -->
    <a
      href="#top"
      class="font-display text-base md:text-lg font-semibold tracking-wide text-[#F5EFE4] hover:text-[#E5C483] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm"
      @click.prevent="emit('select-chapter', 'overview')"
    >
      {{ profile.name }}
    </a>

    <!-- Zone 2: 6 Clean Single-Line Navigation Links -->
    <nav
      :aria-label="ui.topBar.navAria"
      class="hidden md:flex items-center gap-6"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm"
        :class="
          activeChapter === item.id
            ? 'text-[#F5EFE4]'
            : 'text-[#B5A998] hover:text-[#F5EFE4]'
        "
        @click="emit('select-chapter', item.id)"
      >
        {{ item.label }}
        <span
          class="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D6AE66] transition-transform duration-200 origin-left"
          :class="activeChapter === item.id ? 'scale-x-100' : 'scale-x-0'"
          aria-hidden="true"
        />
      </button>
    </nav>

    <!-- Zone 3: Compact FR/EN Switch + Primary Contact Action -->
    <div class="flex items-center gap-3 shrink-0">
      <button
        type="button"
        :aria-label="ui.topBar.languageSwitchAria"
        class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono-tabular tracking-wider rounded-md border border-[#C8A464]/28 text-[#D8CFC2] hover:border-[#D6AE66]/60 hover:text-[#F5EFE4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
        @click="toggleLocale"
      >
        <span :class="locale === 'fr' ? 'text-[#F2D59B] font-semibold' : 'text-[#8E8170]'">FR</span>
        <span aria-hidden="true" class="text-[#63584B]">/</span>
        <span :class="locale === 'en' ? 'text-[#F2D59B] font-semibold' : 'text-[#8E8170]'">EN</span>
      </button>

      <button
        type="button"
        class="px-4 py-2 text-xs md:text-sm font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C483] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09]"
        @click="emit('open-contact')"
      >
        {{ ui.topBar.contactCta }}
      </button>
    </div>
  </header>
</template>
