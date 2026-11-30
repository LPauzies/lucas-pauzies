<script setup lang="ts">
import type { ChapterId, NodeChapterId } from '../data/portfolio';

defineProps<{
  activeChapter: ChapterId;
}>();

const emit = defineEmits<{
  (e: 'select-chapter', id: ChapterId): void;
  (e: 'open-contact'): void;
}>();

const navItems: { id: NodeChapterId; label: string }[] = [
  { id: 'me', label: 'Profil' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'skills', label: 'Compétences' },
  { id: 'education', label: 'Formation' },
  { id: 'hobbies', label: 'Passions' },
];
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-30 h-16 px-5 md:px-8 flex items-center justify-between gap-8 bg-[#07090F]/88 border-b border-white/10"
  >
    <!-- Zone 1: Single-element Brand Wordmark -->
    <a
      href="#top"
      class="font-display text-base md:text-lg font-semibold tracking-tight text-[#F4F6FA] hover:text-amber-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
      @click.prevent="emit('select-chapter', 'overview')"
    >
      Lucas Pauzies
    </a>

    <!-- Zone 2: 5 Clean Single-Line Navigation Links -->
    <nav
      aria-label="Navigation principale"
      class="hidden md:flex items-center gap-7"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
        :class="
          activeChapter === item.id
            ? 'text-white'
            : 'text-slate-400 hover:text-slate-100'
        "
        @click="emit('select-chapter', item.id)"
      >
        {{ item.label }}
        <span
          class="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-amber-400 transition-transform duration-200 origin-left"
          :class="activeChapter === item.id ? 'scale-x-100' : 'scale-x-0'"
          aria-hidden="true"
        />
      </button>
    </nav>

    <!-- Zone 3: Single Primary Action -->
    <div class="flex items-center shrink-0">
      <button
        type="button"
        class="px-4 py-2 text-xs md:text-sm font-medium text-[#07090F] bg-amber-400 hover:bg-amber-300 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090F]"
        @click="emit('open-contact')"
      >
        Me contacter
      </button>
    </div>
  </header>
</template>
