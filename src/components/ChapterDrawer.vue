<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  X,
} from 'lucide-vue-next';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HOBBIES,
  LANGUAGES,
  PORTFOLIO_NODES,
  PROFILE,
  SKILL_GROUPS,
  computeAge,
  computeExperienceYears,
  getCareerStartYear,
  type NodeChapterId,
} from '../data/portfolio';

const props = defineProps<{
  chapterId: NodeChapterId | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'step', dir: -1 | 1): void;
  (e: 'open-contact'): void;
}>();

const selectedSkillFilter = ref<string>('all');
const experienceYears = computeExperienceYears();
const age = computeAge();
const startYear = getCareerStartYear();

const activeNode = computed(() =>
  PORTFOLIO_NODES.find((n) => n.id === props.chapterId) ?? null
);

const filteredSkillGroups = computed(() => {
  if (selectedSkillFilter.value === 'all') return SKILL_GROUPS;
  return SKILL_GROUPS.filter((g) => g.id === selectedSkillFilter.value);
});
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-3"
  >
    <aside
      v-if="activeNode"
      class="fixed top-20 right-4 md:right-8 bottom-36 z-20 w-[min(460px,calc(100vw-2rem))] flex flex-col rounded-2xl bg-[#0B0E17]/96 border border-white/12 shadow-2xl overflow-hidden"
      :aria-label="`Dossier ${activeNode.title}`"
    >
      <!-- Drawer Header -->
      <div
        class="px-6 pt-5 pb-4 border-b border-white/10 flex items-start justify-between gap-4 shrink-0"
      >
        <div class="min-w-0 space-y-1">
          <p class="text-xs font-medium text-amber-400">
            <span class="font-mono-tabular">{{ activeNode.index }}</span>
            <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
            <span>{{ activeNode.shortLabel }}</span>
          </p>
          <h2 class="font-display text-xl font-semibold text-white tracking-tight">
            {{ activeNode.title }}
          </h2>
          <p class="text-xs text-slate-400 leading-relaxed">
            {{ activeNode.subtitle }}
          </p>
        </div>

        <button
          type="button"
          aria-label="Fermer le dossier (Échap)"
          class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          @click="emit('close')"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Scrollable Dossier Body -->
      <div class="dossier-scroll flex-1 overflow-y-auto px-6 py-5 space-y-6">
        <!-- 01. PROFIL -->
        <template v-if="activeNode.id === 'me'">
          <div class="space-y-4">
            <p class="text-sm text-slate-200 leading-relaxed">
              {{ PROFILE.bio }}
            </p>
            <div class="text-xs text-slate-400 leading-relaxed">
              <span>{{ PROFILE.role }}</span>
              <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
              <span class="font-mono-tabular text-slate-300">{{ age }} ans</span>
              <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
              <span>{{ PROFILE.location }}</span>
              <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
              <span class="font-mono-tabular text-slate-300"
                >Depuis {{ startYear }} ({{ experienceYears }} ans d’XP)</span
              >
            </div>
          </div>

          <div
            class="grid grid-cols-3 gap-4 pt-5 border-t border-white/10"
          >
            <div v-for="metric in PROFILE.metrics" :key="metric.label">
              <div class="font-display font-mono-tabular text-2xl font-semibold text-white">
                {{ metric.value }}
              </div>
              <div class="text-xs text-slate-400 mt-1 leading-snug">
                {{ metric.label }}
              </div>
            </div>
          </div>

          <div class="pt-5 border-t border-white/10 flex items-center gap-3">
            <button
              type="button"
              class="px-4 py-2 text-xs font-medium text-[#07090F] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              @click="emit('open-contact')"
            >
              Discuter d’un projet
            </button>
            <a
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/30 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>GitHub</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </template>

        <!-- 02. EXPÉRIENCES -->
        <template v-else-if="activeNode.id === 'experiences'">
          <div class="divide-y divide-white/10">
            <article
              v-for="exp in EXPERIENCES"
              :key="exp.id"
              class="py-5 first:pt-0 last:pb-0 space-y-2.5"
            >
              <div class="text-xs text-slate-400">
                <span class="font-mono-tabular text-amber-400">{{
                  exp.period
                }}</span>
                <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
                <span>{{ exp.company }}</span>
                <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
                <span>{{ exp.location }}</span>
              </div>
              <h3 class="font-display text-base font-semibold text-white">
                {{ exp.role }}
              </h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                {{ exp.summary }}
              </p>
              <p class="text-xs text-amber-300/90 leading-relaxed">
                Impact : {{ exp.impact }}
              </p>
              <p class="text-xs text-slate-400 pt-1">
                {{ exp.stack.join(' · ') }}
              </p>
            </article>
          </div>
        </template>

        <!-- 03. COMPÉTENCES IT -->
        <template v-else-if="activeNode.id === 'skills'">
          <!-- Functional Interactive Filter Control -->
          <div
            class="flex items-center gap-1 p-1 rounded-lg bg-white/5 overflow-x-auto"
            role="tablist"
            aria-label="Filtrer par domaine technique"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="selectedSkillFilter === 'all'"
              class="px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              :class="
                selectedSkillFilter === 'all'
                  ? 'bg-amber-400 text-[#07090F] font-semibold'
                  : 'text-slate-400 hover:text-white'
              "
              @click="selectedSkillFilter = 'all'"
            >
              Toutes
            </button>
            <button
              v-for="group in SKILL_GROUPS"
              :key="group.id"
              type="button"
              role="tab"
              :aria-selected="selectedSkillFilter === group.id"
              class="px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              :class="
                selectedSkillFilter === group.id
                  ? 'bg-amber-400 text-[#07090F] font-semibold'
                  : 'text-slate-400 hover:text-white'
              "
              @click="selectedSkillFilter = group.id"
            >
              {{ group.category }}
            </button>
          </div>

          <div class="divide-y divide-white/10">
            <section
              v-for="group in filteredSkillGroups"
              :key="group.id"
              class="py-5 first:pt-1 last:pb-0 space-y-4"
            >
              <div>
                <h3 class="font-display text-sm font-semibold text-white">
                  {{ group.category }}
                </h3>
                <p class="text-xs text-slate-400 mt-0.5">
                  {{ group.description }}
                </p>
              </div>

              <div class="space-y-3">
                <div v-for="skill in group.items" :key="skill.name" class="space-y-1.5">
                  <div class="flex items-baseline justify-between gap-3">
                    <span class="text-sm font-medium text-slate-100">{{
                      skill.name
                    }}</span>
                    <span class="font-mono-tabular text-xs text-amber-400"
                      >{{ skill.level }}%</span
                    >
                  </div>
                  <div class="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
                    <div
                      class="h-full rounded-full bg-amber-400 transition-all duration-300"
                      :style="{ width: `${skill.level}%` }"
                    />
                  </div>
                  <p class="text-xs text-slate-400">{{ skill.context }}</p>
                </div>
              </div>
            </section>
          </div>
        </template>

        <!-- 04. FORMATION -->
        <template v-else-if="activeNode.id === 'education'">
          <div class="divide-y divide-white/10">
            <article
              v-for="edu in EDUCATION"
              :key="edu.id"
              class="py-5 first:pt-0 last:pb-0 space-y-2.5"
            >
              <div class="text-xs text-slate-400">
                <span class="font-mono-tabular text-amber-400">{{
                  edu.period
                }}</span>
                <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
                <span>{{ edu.institution }}</span>
              </div>
              <h3 class="font-display text-base font-semibold text-white">
                {{ edu.degree }}
              </h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                {{ edu.focus }}
              </p>
              <ul class="space-y-1.5 pt-1 text-xs text-slate-400 list-disc pl-4">
                <li v-for="hl in edu.highlights" :key="hl">{{ hl }}</li>
              </ul>
            </article>
          </div>
        </template>

        <!-- 05. CERTIFICATIONS -->
        <template v-else-if="activeNode.id === 'certifications'">
          <div class="divide-y divide-white/10">
            <article
              v-for="cert in CERTIFICATIONS"
              :key="cert.id"
              class="py-4 first:pt-0 last:pb-0 space-y-1.5"
            >
              <div class="text-xs text-slate-400">
                <span class="font-mono-tabular text-amber-400">{{
                  cert.year
                }}</span>
                <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
                <span>{{ cert.issuer }}</span>
                <span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
                <span>{{ cert.domain }}</span>
              </div>
              <h3 class="font-display text-sm font-semibold text-white">
                {{ cert.title }}
              </h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                {{ cert.credentialNote }}
              </p>
            </article>
          </div>
        </template>

        <!-- 06. LANGUES -->
        <template v-else-if="activeNode.id === 'languages'">
          <div class="divide-y divide-white/10">
            <article
              v-for="lang in LANGUAGES"
              :key="lang.name"
              class="py-5 first:pt-0 last:pb-0 space-y-2"
            >
              <div class="flex items-baseline justify-between gap-2">
                <h3 class="font-display text-base font-semibold text-white">
                  {{ lang.name }}
                </h3>
                <span class="text-xs text-amber-400 font-medium">{{
                  lang.level
                }}</span>
              </div>
              <div class="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
                <div
                  class="h-full rounded-full bg-amber-400"
                  :style="{ width: `${lang.score}%` }"
                />
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                {{ lang.details }}
              </p>
            </article>
          </div>
        </template>

        <!-- 07. PASSIONS -->
        <template v-else-if="activeNode.id === 'hobbies'">
          <div class="divide-y divide-white/10">
            <article
              v-for="hobby in HOBBIES"
              :key="hobby.title"
              class="py-4 first:pt-0 last:pb-0 space-y-1.5"
            >
              <p class="text-xs text-amber-400">{{ hobby.domain }}</p>
              <h3 class="font-display text-base font-semibold text-white">
                {{ hobby.title }}
              </h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                {{ hobby.description }}
              </p>
            </article>
          </div>
        </template>
      </div>

      <!-- Drawer Footer Navigation -->
      <div
        class="px-6 py-3.5 border-t border-white/10 flex items-center justify-between gap-3 shrink-0 bg-[#090C14]"
      >
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          @click="emit('step', -1)"
        >
          <ArrowLeft class="w-3.5 h-3.5" />
          <span>Précédent</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
          @click="emit('step', 1)"
        >
          <span>Suivant</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  </Transition>
</template>
