<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  X,
} from 'lucide-vue-next';
import {
  computeAge,
  computeExperienceYears,
  getCareerStartYear,
  usePortfolioData,
  type NodeChapterId,
} from '../data/portfolio';
import { useI18n } from '../i18n';

const props = defineProps<{
  chapterId: NodeChapterId | null;
  exploreMode?: boolean;
  controlsHidden?: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'step', dir: -1 | 1): void;
  (e: 'open-contact'): void;
}>();

const { ui, format } = useI18n();
const {
  profile,
  nodes,
  experiences,
  education,
  projects,
  skillGroups,
  languages,
  hobbies,
} = usePortfolioData();

const selectedSkillFilter = ref<string>('all');
const experienceYears = computeExperienceYears();
const age = computeAge();
const startYear = getCareerStartYear();

const activeNode = computed(() =>
  nodes.value.find((n) => n.id === props.chapterId) ?? null
);

const filteredSkillGroups = computed(() => {
  if (selectedSkillFilter.value === 'all') return skillGroups.value;
  return skillGroups.value.filter((g) => g.id === selectedSkillFilter.value);
});
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-250 ease-out"
    enter-from-class="opacity-0 translate-y-4 scale-[0.985]"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition-all duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-3 scale-[0.985]"
  >
    <aside
      v-if="activeNode"
      class="fixed top-20 right-4 md:right-8 z-20 w-[min(460px,calc(100vw-2rem))] flex flex-col rounded-xl bg-[#120E0B]/95 border border-[#C8A464]/35 shadow-2xl overflow-hidden"
      :class="exploreMode ? 'bottom-24' : controlsHidden ? 'bottom-16' : 'bottom-36'"
      :aria-label="format(ui.drawer.ariaLabel, { title: activeNode.title })"
    >
      <!-- Illuminated Parchment Top Filigree Accent -->
      <div
        class="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D6AE66]/80 to-transparent shrink-0"
        aria-hidden="true"
      />

      <!-- Drawer Header -->
      <div
        class="px-6 pt-5 pb-4 border-b border-[#C8A464]/18 flex items-start justify-between gap-4 shrink-0"
      >
        <div class="min-w-0 space-y-1">
          <p class="text-xs font-medium text-[#D6AE66]">
            <span class="font-mono-tabular">{{ activeNode.index }}</span>
            <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
            <span>{{ activeNode.landmarkName }}</span>
          </p>
          <h2 class="font-display text-xl font-semibold text-[#F7F1E5] tracking-wide">
            {{ activeNode.title }}
          </h2>
          <p class="text-xs text-[#B5A998] leading-relaxed">
            {{ activeNode.subtitle }}
          </p>
        </div>

        <button
          type="button"
          :aria-label="ui.drawer.closeAria"
          class="p-2 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]"
          @click="emit('close')"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Scrollable Parchment Dossier Body with subtle chapter turn transition -->
      <div class="dossier-scroll flex-1 overflow-y-auto px-6 py-5 space-y-6">
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 translate-x-2"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-120 ease-in"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-2"
        >
          <div :key="activeNode.id" class="space-y-6">
            <!-- 01. PROFILE -->
            <template v-if="activeNode.id === 'me'">
              <div class="space-y-4">
                <p class="text-sm text-[#E8DFD1] leading-relaxed">
                  {{ profile.bio }}
                </p>
                <div class="text-xs text-[#B5A998] leading-relaxed">
                  <span>{{ profile.role }}</span>
                  <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                  <span class="font-mono-tabular text-[#E5C483]">{{
                    format(ui.drawer.age, { age })
                  }}</span>
                  <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                  <span>{{ profile.location }}</span>
                  <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                  <span class="font-mono-tabular text-[#DFD5C6]">{{
                    format(ui.drawer.since, {
                      year: startYear,
                      years: experienceYears,
                    })
                  }}</span>
                </div>
              </div>

              <!-- Core ClickHouse & Dagster Expertise inside Profile -->
              <div class="pt-4 border-t border-[#C8A464]/18 space-y-3">
                <h3 class="font-display text-xs font-semibold uppercase tracking-wider text-[#D6AE66]">
                  {{ profile.expertiseTitle }}
                </h3>
                <div class="space-y-2.5">
                  <div
                    v-for="item in profile.expertise"
                    :key="item.title"
                    class="border-l border-[#C8A464]/35 pl-3 space-y-0.5"
                  >
                    <div class="text-sm font-medium text-[#F7F1E5]">
                      {{ item.title }}
                    </div>
                    <p class="text-xs text-[#DFD5C6] leading-relaxed">
                      {{ item.description }}
                    </p>
                  </div>
                </div>
              </div>

              <div
                class="grid gap-4 pt-5 border-t border-[#C8A464]/18"
                :class="profile.metrics.length === 2 ? 'grid-cols-2' : 'grid-cols-3'"
              >
                <div
                  v-for="metric in profile.metrics"
                  :key="metric.label"
                  class="transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div class="font-display font-mono-tabular text-2xl font-semibold text-[#F7F1E5]">
                    {{ metric.value }}
                  </div>
                  <div class="text-xs text-[#B5A998] mt-1 leading-snug">
                    {{ metric.label }}
                  </div>
                </div>
              </div>

              <div class="pt-5 border-t border-[#C8A464]/18 flex items-center gap-3">
                <button
                  type="button"
                  class="px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  @click="emit('open-contact')"
                >
                  {{ ui.drawer.discussProject }}
                </button>
                <a
                  :href="profile.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#E8DFD1] hover:text-[#F5EFE4] border border-[#C8A464]/30 hover:border-[#D6AE66]/60 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>{{ ui.drawer.github }}</span>
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>
              </div>
            </template>

            <!-- 02. EXPERIENCES -->
            <template v-else-if="activeNode.id === 'experiences'">
              <div class="divide-y divide-[#C8A464]/16">
                <article
                  v-for="exp in experiences"
                  :key="exp.id"
                  class="py-5 first:pt-0 last:pb-0 space-y-2.5 transition-colors duration-150"
                >
                  <div class="text-xs text-[#B5A998]">
                    <span class="font-mono-tabular text-[#D6AE66]">{{
                      exp.period
                    }}</span>
                    <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                    <span>{{ exp.company }}</span>
                    <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                    <span>{{ exp.location }}</span>
                  </div>
                  <h3 class="font-display text-base font-semibold text-[#F7F1E5]">
                    {{ exp.role }}
                  </h3>
                  <p class="text-sm text-[#DFD5C6] leading-relaxed">
                    {{ exp.summary }}
                  </p>
                  <p class="text-xs text-[#E5C483] leading-relaxed">
                    {{ ui.drawer.impactPrefix }} {{ exp.impact }}
                  </p>
                  <p class="text-xs text-[#A59887] pt-1">
                    {{ exp.stack.join(' · ') }}
                  </p>
                </article>
              </div>
            </template>

            <!-- 03. SKILLS -->
            <template v-else-if="activeNode.id === 'skills'">
              <div
                class="flex items-center gap-1 p-1 rounded-md bg-[#C8A464]/10 overflow-x-auto"
                role="tablist"
                :aria-label="ui.drawer.skillsFilterAria"
              >
                <button
                  type="button"
                  role="tab"
                  :aria-selected="selectedSkillFilter === 'all'"
                  class="px-2.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  :class="
                    selectedSkillFilter === 'all'
                      ? 'bg-[#D6AE66] text-[#120E0A] font-semibold'
                      : 'text-[#B5A998] hover:text-[#F5EFE4]'
                  "
                  @click="selectedSkillFilter = 'all'"
                >
                  {{ ui.drawer.skillsAll }}
                </button>
                <button
                  v-for="group in skillGroups"
                  :key="group.id"
                  type="button"
                  role="tab"
                  :aria-selected="selectedSkillFilter === group.id"
                  class="px-2.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  :class="
                    selectedSkillFilter === group.id
                      ? 'bg-[#D6AE66] text-[#120E0A] font-semibold'
                      : 'text-[#B5A998] hover:text-[#F5EFE4]'
                  "
                  @click="selectedSkillFilter = group.id"
                >
                  {{ group.category }}
                </button>
              </div>

              <div class="divide-y divide-[#C8A464]/16">
                <section
                  v-for="group in filteredSkillGroups"
                  :key="group.id"
                  class="py-5 first:pt-1 last:pb-0 space-y-4"
                >
                  <div>
                    <h3 class="font-display text-sm font-semibold text-[#F7F1E5]">
                      {{ group.category }}
                    </h3>
                    <p class="text-xs text-[#B5A998] mt-0.5">
                      {{ group.description }}
                    </p>
                  </div>

                  <ul class="space-y-3">
                    <li
                      v-for="skill in group.items"
                      :key="skill.name"
                      class="border-l border-[#C8A464]/28 pl-3 space-y-0.5"
                    >
                      <div class="text-sm font-medium text-[#F5EFE4]">
                        {{ skill.name }}
                      </div>
                      <p class="text-xs text-[#A59887] leading-relaxed">
                        {{ skill.context }}
                      </p>
                    </li>
                  </ul>
                </section>
              </div>
            </template>

            <!-- 04. EDUCATION -->
            <template v-else-if="activeNode.id === 'education'">
              <div class="divide-y divide-[#C8A464]/16">
                <article
                  v-for="edu in education"
                  :key="edu.id"
                  class="py-5 first:pt-0 last:pb-0 space-y-2.5"
                >
                  <div class="text-xs text-[#B5A998]">
                    <span class="font-mono-tabular text-[#D6AE66]">{{
                      edu.period
                    }}</span>
                    <span aria-hidden="true" class="mx-1.5 text-[#7A6B58]">·</span>
                    <span>{{ edu.institution }}</span>
                  </div>
                  <h3 class="font-display text-base font-semibold text-[#F7F1E5]">
                    {{ edu.degree }}
                  </h3>
                  <p class="text-sm text-[#DFD5C6] leading-relaxed">
                    {{ edu.focus }}
                  </p>
                  <ul class="space-y-1.5 pt-1 text-xs text-[#B5A998] list-disc pl-4">
                    <li v-for="hl in edu.highlights" :key="hl">{{ hl }}</li>
                  </ul>
                </article>
              </div>
            </template>

            <!-- 05. PROJECTS -->
            <template v-else-if="activeNode.id === 'projects'">
              <div class="divide-y divide-[#C8A464]/16">
                <article
                  v-for="project in projects"
                  :key="project.id"
                  class="py-5 first:pt-0 last:pb-0 space-y-2.5"
                >
                  <p class="text-xs text-[#D6AE66]">{{ project.category }}</p>
                  <h3 class="font-display text-base font-semibold text-[#F7F1E5]">
                    {{ project.title }}
                  </h3>
                  <p class="text-sm text-[#DFD5C6] leading-relaxed">
                    {{ project.description }}
                  </p>
                  <p class="text-xs text-[#A59887]">
                    {{ project.stack.join(' · ') }}
                  </p>
                  <div class="pt-1.5 flex flex-wrap items-center gap-2">
                    <a
                      v-for="link in project.links"
                      :key="link.url"
                      :href="link.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E8DFD1] hover:text-[#F5EFE4] bg-[#C8A464]/8 hover:bg-[#C8A464]/16 border border-[#C8A464]/30 hover:border-[#D6AE66]/65 rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>{{ link.label }}</span>
                      <ExternalLink class="w-3 h-3 text-[#D6AE66]" />
                    </a>
                  </div>
                </article>
              </div>
            </template>

            <!-- 06. LANGUAGES -->
            <template v-else-if="activeNode.id === 'languages'">
              <div class="divide-y divide-[#C8A464]/16">
                <article
                  v-for="lang in languages"
                  :key="lang.name"
                  class="py-5 first:pt-0 last:pb-0 space-y-2"
                >
                  <div class="flex items-baseline justify-between gap-2">
                    <h3 class="font-display text-base font-semibold text-[#F7F1E5]">
                      {{ lang.name }}
                    </h3>
                    <span class="text-xs text-[#D6AE66] font-medium">{{
                      lang.level
                    }}</span>
                  </div>
                  <div class="h-1.5 w-full rounded-full bg-[#C8A464]/16 overflow-hidden">
                    <div
                      class="h-full rounded-full bg-[#D6AE66]"
                      :style="{ width: `${lang.score}%` }"
                    />
                  </div>
                  <p class="text-xs text-[#DFD5C6] leading-relaxed">
                    {{ lang.details }}
                  </p>
                </article>
              </div>
            </template>

            <!-- 07. HOBBIES -->
            <template v-else-if="activeNode.id === 'hobbies'">
              <div class="divide-y divide-[#C8A464]/16">
                <article
                  v-for="hobby in hobbies"
                  :key="hobby.title"
                  class="py-4 first:pt-0 last:pb-0 space-y-1.5"
                >
                  <p class="text-xs text-[#D6AE66]">{{ hobby.domain }}</p>
                  <h3 class="font-display text-base font-semibold text-[#F7F1E5]">
                    {{ hobby.title }}
                  </h3>
                  <p class="text-sm text-[#DFD5C6] leading-relaxed">
                    {{ hobby.description }}
                  </p>
                </article>
              </div>
            </template>
          </div>
        </Transition>
      </div>

      <!-- Drawer Footer Navigation (hidden in Free-Roam where you walk directly between monuments) -->
      <div
        v-if="!exploreMode"
        class="px-6 py-3.5 border-t border-[#C8A464]/18 flex items-center justify-between gap-3 shrink-0 bg-[#0E0B09]"
      >
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8CFC2] hover:text-[#F5EFE4] transition-colors cursor-pointer whitespace-nowrap"
          @click="emit('step', -1)"
        >
          <ArrowLeft class="w-3.5 h-3.5" />
          <span>{{ ui.drawer.prev }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6AE66] hover:text-[#E5C483] transition-colors cursor-pointer whitespace-nowrap"
          @click="emit('step', 1)"
        >
          <span>{{ ui.drawer.next }}</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  </Transition>
</template>
