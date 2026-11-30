<script setup lang="ts">
import { ref } from 'vue';
import { Check, Copy, ExternalLink, Send, X } from 'lucide-vue-next';
import { usePortfolioData } from '../data/portfolio';
import { useI18n } from '../i18n';

defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { ui, format } = useI18n();
const { profile } = usePortfolioData();

const copied = ref(false);
const senderName = ref('');
const senderEmail = ref('');
const message = ref('');
const submitted = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.value.email);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    copied.value = false;
  }
}

function submitInquiry() {
  if (!senderName.value.trim() || !senderEmail.value.trim() || !message.value.trim()) {
    return;
  }
  submitted.value = true;
}

function resetAndClose() {
  submitted.value = false;
  senderName.value = '';
  senderEmail.value = '';
  message.value = '';
  emit('close');
}
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-150"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      @click.self="resetAndClose"
    >
      <div
        class="w-full max-w-lg rounded-xl bg-[#120E0B] border border-[#C8A464]/30 shadow-2xl overflow-hidden"
      >
        <div
          class="px-6 py-5 border-b border-[#C8A464]/18 flex items-start justify-between gap-4"
        >
          <div class="space-y-1">
            <p class="text-xs font-medium text-[#D6AE66]">
              {{ profile.location }}
            </p>
            <h2
              id="contact-modal-title"
              class="font-display text-xl font-semibold text-[#F7F1E5]"
            >
              {{ format(ui.contact.title, { name: profile.name }) }}
            </h2>
          </div>
          <button
            type="button"
            :aria-label="ui.contact.closeAria"
            class="p-2 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer"
            @click="resetAndClose"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- Direct Channels -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C8A464]/18">
            <div class="space-y-0.5">
              <p class="text-xs text-[#B5A998]">{{ ui.contact.directAddress }}</p>
              <p class="font-mono-tabular text-sm text-[#F5EFE4]">
                {{ profile.email }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#C8A464]/30 text-[#E8DFD1] hover:text-[#F5EFE4] hover:border-[#D6AE66]/60 transition-colors cursor-pointer whitespace-nowrap"
                @click="copyEmail"
              >
                <Check v-if="copied" class="w-3.5 h-3.5 text-[#D6AE66]" />
                <Copy v-else class="w-3.5 h-3.5" />
                <span>{{ copied ? ui.contact.copied : ui.contact.copy }}</span>
              </button>
              <a
                :href="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#C8A464]/30 text-[#E8DFD1] hover:text-[#F5EFE4] hover:border-[#D6AE66]/60 transition-colors whitespace-nowrap"
              >
                <span>{{ ui.contact.github }}</span>
                <ExternalLink class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <!-- Confirmation State -->
          <div v-if="submitted" class="py-6 text-center space-y-3">
            <div
              class="w-10 h-10 mx-auto rounded-full bg-[#D6AE66]/15 border border-[#D6AE66]/45 flex items-center justify-center text-[#D6AE66]"
            >
              <Check class="w-5 h-5" />
            </div>
            <h3 class="font-display text-lg font-semibold text-[#F7F1E5]">
              {{ ui.contact.successTitle }}
            </h3>
            <p class="text-sm text-[#DFD5C6] leading-relaxed">
              {{
                format(ui.contact.successBody, {
                  name: senderName,
                  email: profile.email,
                })
              }}
            </p>
            <button
              type="button"
              class="mt-2 px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors cursor-pointer"
              @click="resetAndClose"
            >
              {{ ui.contact.backToScene }}
            </button>
          </div>

          <!-- Quick Message Form -->
          <form v-else class="space-y-4" @submit.prevent="submitInquiry">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label class="block space-y-1.5">
                <span class="text-xs font-medium text-[#DFD5C6]">{{
                  ui.contact.nameLabel
                }}</span>
                <input
                  v-model="senderName"
                  type="text"
                  required
                  :placeholder="ui.contact.namePlaceholder"
                  class="w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66]"
                />
              </label>
              <label class="block space-y-1.5">
                <span class="text-xs font-medium text-[#DFD5C6]">{{
                  ui.contact.emailLabel
                }}</span>
                <input
                  v-model="senderEmail"
                  type="email"
                  required
                  :placeholder="ui.contact.emailPlaceholder"
                  class="w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66]"
                />
              </label>
            </div>

            <label class="block space-y-1.5">
              <span class="text-xs font-medium text-[#DFD5C6]">{{
                ui.contact.messageLabel
              }}</span>
              <textarea
                v-model="message"
                rows="3"
                required
                :placeholder="ui.contact.messagePlaceholder"
                class="w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66] resize-none"
              />
            </label>

            <div class="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                class="px-4 py-2 text-xs font-medium text-[#B5A998] hover:text-[#F5EFE4] transition-colors cursor-pointer"
                @click="resetAndClose"
              >
                {{ ui.contact.cancel }}
              </button>
              <button
                type="submit"
                class="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors cursor-pointer"
              >
                <Send class="w-3.5 h-3.5" />
                <span>{{ ui.contact.send }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Transition>
</template>
