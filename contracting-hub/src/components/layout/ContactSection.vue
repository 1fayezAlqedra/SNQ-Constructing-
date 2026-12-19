<script setup>
import { ref, computed, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import bgPatternImg from '../../assets/Navbar/Bg-img.jpg';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';
import contactUsImg from '../../assets/contactus/contactus.png';

const props = defineProps({
  contactTo: {
    type: [String, Object],
    default: null
  }
});

const emit = defineEmits(['open-contact']);
const { t, locale } = useI18n();

const resolvedTarget = computed(() => props.contactTo ?? t('contactCta.contactPath'));
const isRouterLink = computed(
  () =>
    typeof resolvedTarget.value === 'object' ||
    (typeof resolvedTarget.value === 'string' && resolvedTarget.value.startsWith('/'))
);

const activeCardKey = ref(null);
let cardTimer = null;

function isTouchDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

function handleCardTap(key) {
  if (!isTouchDevice()) return;
  activeCardKey.value = key;
  clearTimeout(cardTimer);
  cardTimer = setTimeout(() => {
    activeCardKey.value = null;
  }, 1200);
}

const highlights = [
  {
    key: 'fastReply',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    key: 'guidance',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  }
];

onBeforeUnmount(() => {
  clearTimeout(cardTimer);
});
</script>

<template>
  <section
    id="contact-cta"
    aria-labelledby="contact-cta-heading"
    :style="{
      '--site-bg': `url(${bgPatternImg})`,
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full py-16 sm:py-20 lg:py-24 bg-[#bec1c2] text-[#26292E] border-t border-[#3A3F47]/15 overflow-hidden"
  >
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        <!-- Left / Start Column: Short Customer Care Pitch -->
        <div class="lg:col-span-7">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E7EB] border-2 border-[#3A3F47]/30 mb-5">
            <span class="w-2 h-2 rounded-full bg-[#4B5563]" />
            <span class="text-xs sm:text-sm font-extrabold tracking-normal text-[#26292E]">
              {{ t('contactCta.badge') }}
            </span>
          </div>

          <h2
            id="contact-cta-heading"
            class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#26292E] leading-[1.35] lg:leading-[1.25] tracking-normal"
          >
            {{ t('contactCta.title') }}
          </h2>

          <p class="mt-4 text-base sm:text-lg text-[#3A3F47] leading-[1.8] font-bold tracking-normal">
            {{ t('contactCta.description') }}
          </p>

          <!-- Compact Highlights matching About cards -->
          <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <article
              v-for="item in highlights"
              :key="item.key"
              @pointerdown="handleCardTap(item.key)"
              :class="[
                'contact-card-surface tap-safe group rounded-2xl border-2 p-5 transition-all duration-300 shadow-xs cursor-default',
                activeCardKey === item.key ? 'is-card-active border-[#9CA3AF]' : 'border-[#3A3F47]/25'
              ]"
            >
              <div class="card-icon w-11 h-11 rounded-xl bg-[#4B5563] text-[#F9FAFB] flex items-center justify-center mb-4 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
                </svg>
              </div>

              <p class="card-text text-sm sm:text-[15px] font-extrabold text-[#26292E] leading-[1.6] tracking-normal transition-colors duration-200">
                {{ t(`contactCta.highlights.${item.key}`) }}
              </p>
            </article>
          </div>

          <!-- Contact Page Link -->
          <div class="mt-7 flex flex-wrap items-center gap-3.5">
            <RouterLink
              v-if="isRouterLink"
              :to="resolvedTarget"
              @click="emit('open-contact')"
              class="tap-safe inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#4B5563] hover:bg-[#374151] active:bg-[#26292E] text-[#F9FAFB] font-extrabold text-sm sm:text-base border border-[#3A3F47]/50 shadow-md transition-all duration-200"
            >
              <span>{{ t('contactCta.cta') }}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4 h-4"
                :class="locale === 'ar' ? 'rotate-180' : ''"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </RouterLink>

            <a
              v-else
              :href="resolvedTarget"
              @click="emit('open-contact')"
              class="tap-safe inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#4B5563] hover:bg-[#374151] active:bg-[#26292E] text-[#F9FAFB] font-extrabold text-sm sm:text-base border border-[#3A3F47]/50 shadow-md transition-all duration-200"
            >
              <span>{{ t('contactCta.cta') }}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4 h-4"
                :class="locale === 'ar' ? 'rotate-180' : ''"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Right / End Column: Background-free Illustration -->
        <div class="lg:col-span-5 flex items-center justify-center">
          <div class="relative w-full max-w-sm sm:max-w-md aspect-[4/3] flex items-center justify-center select-none pointer-events-none">
            <img
              :src="contactUsImg"
              :alt="t('contactCta.imageAlt')"
              class="contactus-cutout w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(24,26,31,0.22)]"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.tap-safe {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

.contactus-cutout {
  mix-blend-mode: multiply;
  -webkit-mask-image: radial-gradient(ellipse 74% 72% at 50% 50%, #000 72%, rgba(0, 0, 0, 0.25) 92%, transparent 100%);
  mask-image: radial-gradient(ellipse 74% 72% at 50% 50%, #000 72%, rgba(0, 0, 0, 0.25) 92%, transparent 100%);
}

.contact-card-surface {
  position: relative;
  background-image: var(--site-bg);
  background-repeat: repeat;
  background-size: 420px 420px;
  background-position: top center;
  background-color: transparent;
  color: #26292E;
}

.contact-card-surface.is-card-active {
  background-image: var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #181A1F;
  border-color: #9CA3AF;
  color: #F9FAFB;
}

.contact-card-surface.is-card-active .card-icon {
  background-color: #9CA3AF;
  color: #181A1F;
  transform: scale(1.05);
}

.contact-card-surface.is-card-active .card-text {
  color: #F9FAFB;
}

@media (hover: hover) and (pointer: fine) {
  .contact-card-surface:hover {
    background-image: var(--hover-bg);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-color: #181A1F;
    border-color: #9CA3AF;
    color: #F9FAFB;
  }

  .contact-card-surface:hover .card-icon {
    background-color: #9CA3AF;
    color: #181A1F;
    transform: scale(1.05);
  }

  .contact-card-surface:hover .card-text {
    color: #F9FAFB;
  }
}
</style>