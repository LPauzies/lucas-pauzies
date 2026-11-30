<script setup lang="ts">
import { ref } from 'vue';
import { Check, Copy, ExternalLink, Send, X } from 'lucide-vue-next';
import { PROFILE } from '../data/portfolio';

defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const copied = ref(false);
const senderName = ref('');
const senderEmail = ref('');
const message = ref('');
const submitted = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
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
        class="w-full max-w-lg rounded-2xl bg-[#0B0E17] border border-white/12 shadow-2xl overflow-hidden"
      >
        <div
          class="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4"
        >
          <div class="space-y-1">
            <p class="text-xs font-medium text-amber-400">
              {{ PROFILE.location }}
            </p>
            <h2
              id="contact-modal-title"
              class="font-display text-xl font-semibold text-white"
            >
              Contacter {{ PROFILE.name }}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fermer la fenêtre de contact"
            class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
            @click="resetAndClose"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- Direct Channels -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
            <div class="space-y-0.5">
              <p class="text-xs text-slate-400">Adresse directe</p>
              <p class="font-mono-tabular text-sm text-white">
                {{ PROFILE.email }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/15 text-slate-200 hover:text-white hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap"
                @click="copyEmail"
              >
                <Check v-if="copied" class="w-3.5 h-3.5 text-amber-400" />
                <Copy v-else class="w-3.5 h-3.5" />
                <span>{{ copied ? 'Copié' : 'Copier' }}</span>
              </button>
              <a
                :href="PROFILE.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/15 text-slate-200 hover:text-white hover:border-white/30 transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ExternalLink class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <!-- Confirmation State -->
          <div v-if="submitted" class="py-6 text-center space-y-3">
            <div
              class="w-10 h-10 mx-auto rounded-full bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-400"
            >
              <Check class="w-5 h-5" />
            </div>
            <h3 class="font-display text-lg font-semibold text-white">
              Message préparé
            </h3>
            <p class="text-sm text-slate-300 leading-relaxed">
              Merci {{ senderName }}. Votre prise de contact est enregistrée —
              vous pouvez aussi m’écrire directement à {{ PROFILE.email }}.
            </p>
            <button
              type="button"
              class="mt-2 px-4 py-2 text-xs font-medium text-[#07090F] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer"
              @click="resetAndClose"
            >
              Retour à l’expérience 3D
            </button>
          </div>

          <!-- Quick Message Form -->
          <form v-else class="space-y-4" @submit.prevent="submitInquiry">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label class="block space-y-1.5">
                <span class="text-xs font-medium text-slate-300">Nom</span>
                <input
                  v-model="senderName"
                  type="text"
                  required
                  placeholder="Votre nom"
                  class="w-full px-3 py-2 text-sm text-white bg-white/5 border border-white/12 rounded-lg focus:outline-none focus:border-amber-400"
                />
              </label>
              <label class="block space-y-1.5">
                <span class="text-xs font-medium text-slate-300">Email</span>
                <input
                  v-model="senderEmail"
                  type="email"
                  required
                  placeholder="vous@entreprise.com"
                  class="w-full px-3 py-2 text-sm text-white bg-white/5 border border-white/12 rounded-lg focus:outline-none focus:border-amber-400"
                />
              </label>
            </div>

            <label class="block space-y-1.5">
              <span class="text-xs font-medium text-slate-300">Message</span>
              <textarea
                v-model="message"
                rows="3"
                required
                placeholder="Parlez-moi de votre projet, équipe ou besoin d’architecture..."
                class="w-full px-3 py-2 text-sm text-white bg-white/5 border border-white/12 rounded-lg focus:outline-none focus:border-amber-400 resize-none"
              />
            </label>

            <div class="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                @click="resetAndClose"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#07090F] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer"
              >
                <Send class="w-3.5 h-3.5" />
                <span>Envoyer</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Transition>
</template>
