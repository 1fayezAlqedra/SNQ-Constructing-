<script setup>
import { ref, onBeforeUnmount } from "vue";

import { useI18n } from "vue-i18n";

import patternBg from "../../assets/Navbar/bg-img.jpg";

import hoverBgImg from "../../assets/Navbar/hover-bg.jpg";

import berdiglioTurkoImg from "../../assets/marble/berdiglio-turko.png";

import blackAndGoldImg from "../../assets/marble/Black-and-Gold.png";

import blackWoodImg from "../../assets/marble/black-wood.png";

import bvlgariBrownImg from "../../assets/marble/bvlgari-brown.png";

import carraraWhiteImg from "../../assets/marble/Carrara-White.png";

import darkEmperadorImg from "../../assets/marble/Dark-Emperador.jpg";

import fishGoldGraniteImg from "../../assets/marble/fish-gold-granite.webp";

import onyxPinkImg from "../../assets/marble/Onyx-Pink.png";

import tannotiGreenImg from "../../assets/marble/Tannoti-Green.jpg";

import tanzaniteImg from "../../assets/marble/tanzanite.png";

import travertineNavonaImg from "../../assets/marble/travertine-navona-extra.png";

import visconWhiteGraniteImg from "../../assets/marble/viscon-white-granite.webp";

const emit = defineEmits(["select-slab", "view-more"]);

const { t, locale } = useI18n();

const activeSlabId = ref(null);

const activeAppKey = ref(null);

let slabTimer = null;

let appTimer = null;

function isTouchDevice() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none), (pointer: coarse)").matches
  );
}

function triggerAppTap(key) {
  if (!isTouchDevice()) return;

  activeAppKey.value = key;

  clearTimeout(appTimer);

  appTimer = setTimeout(() => {
    activeAppKey.value = null;
  }, 1200);
}

const applications = [
  {
    key: "facades",

    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  },

  {
    key: "flooring",

    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  },

  {
    key: "counters",

    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },

  {
    key: "waterjet",

    icon: "M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M8.757 15.243l-2.121 2.121m12.728 0l-2.121-2.121M8.757 8.757L6.636 6.636M12 8a4 4 0 100 8 4 4 0 000-8z",
  },
];

const slabs = [
  {
    id: "berdiglio-turko",
    nameAr: "برديجليو تركو",
    nameEn: "Berdiglio Turko",
    image: berdiglioTurkoImg,
  },

  {
    id: "black-and-gold",
    nameAr: "بلاك أند جولد",
    nameEn: "Black and Gold",
    image: blackAndGoldImg,
  },

  {
    id: "black-wood",
    nameAr: "بلاك وود",
    nameEn: "Black Wood",
    image: blackWoodImg,
  },

  {
    id: "bvlgari-brown",
    nameAr: "بولغاري براون",
    nameEn: "Bvlgari Brown",
    image: bvlgariBrownImg,
  },

  {
    id: "carrara-white",
    nameAr: "كرارا وايت",
    nameEn: "Carrara White",
    image: carraraWhiteImg,
  },

  {
    id: "dark-emperador",
    nameAr: "دارك إمبرادور",
    nameEn: "Dark Emperador",
    image: darkEmperadorImg,
  },

  {
    id: "fish-gold-granite",
    nameAr: "فيش جولد جرانيت",
    nameEn: "Fish Gold Granite",
    image: fishGoldGraniteImg,
  },

  {
    id: "onyx-pink",
    nameAr: "أونيكس بينك",
    nameEn: "Onyx Pink",
    image: onyxPinkImg,
  },

  {
    id: "tannoti-green",
    nameAr: "تانوتي جرين",
    nameEn: "Tannoti Green",
    image: tannotiGreenImg,
  },

  {
    id: "tanzanite",
    nameAr: "تانزانيت",
    nameEn: "Tanzanite",
    image: tanzaniteImg,
  },

  {
    id: "travertine-navona-extra",
    nameAr: "ترافرتين نافونا إكسترا",
    nameEn: "Travertine Navona Extra",
    image: travertineNavonaImg,
  },

  {
    id: "viscon-white-granite",
    nameAr: "فيسكون وايت جرانيت",
    nameEn: "Viscon White Granite",
    image: visconWhiteGraniteImg,
  },
];

function getSlabName(slab) {
  return locale.value === "ar" ? slab.nameAr : slab.nameEn;
}

function handleSlabClick(slab) {
  if (isTouchDevice()) {
    activeSlabId.value = slab.id;

    clearTimeout(slabTimer);

    slabTimer = setTimeout(() => {
      activeSlabId.value = null;
    }, 1200);
  }

  emit("select-slab", slab);
}

function handleViewMore() {
  emit("view-more");
}

onBeforeUnmount(() => {
  clearTimeout(slabTimer);

  clearTimeout(appTimer);
});
</script>

<template>
  <section
    id="marble"
    aria-labelledby="marble-heading"
    :style="{
      backgroundImage: `url(${patternBg})`,

      '--site-bg': `url(${patternBg})`,

      '--hover-bg': `url(${hoverBgImg})`,
    }"
    class="relative w-full py-16 sm:py-20 lg:py-24 bg-repeat bg-[length:380px_380px] sm:bg-[length:460px_460px] bg-top text-[#26292E] border-t border-[#3A3F47]/15 overflow-x-clip"
  >
    <!-- Soft light wash to calm down heavy texture repetition -->

    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-[#F5EFE6]/10"
    />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="max-w-3xl">
          <div
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E7EB]/85 border-2 border-[#3A3F47]/35 mb-4"
          >
            <span class="w-2 h-2 rounded-full bg-[#4B5563]" />

            <span
              class="text-xs sm:text-sm font-extrabold tracking-normal text-[#26292E]"
            >
              {{ t("marble.badge") }}
            </span>
          </div>

          <h2
            id="marble-heading"
            class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#26292E] leading-[1.35] lg:leading-[1.25] tracking-normal"
          >
            {{ t("marble.title") }}
          </h2>

          <p
            class="mt-4 text-base sm:text-lg text-[#3A3F47] leading-[1.75] font-bold tracking-normal"
          >
            {{ t("marble.description") }}
          </p>
        </div>

        <!-- Action Buttons -->

        <div
          class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0"
        >
          <a
            href="#inquiry"
            class="tap-safe inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#4B5563] hover:bg-[#374151] active:bg-[#26292E] text-[#F9FAFB] font-extrabold text-sm sm:text-base tracking-normal border border-[#26292E]/40 shadow-md transition-all duration-200 whitespace-nowrap"
          >
            <span>{{ t("marble.cta") }}</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4"
              :class="locale === 'ar' ? 'rotate-180' : ''"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>

          <a
            href="#projects"
            class="marble-gray-hover tap-safe inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#E5E7EB]/85 border-2 border-[#4B5563]/40 text-[#26292E] font-extrabold text-sm sm:text-base tracking-normal transition-all duration-200 whitespace-nowrap"
          >
            {{ t("marble.secondaryCta") }}
          </a>
        </div>
      </div>

      <!-- Framed Symmetrical Overlapping Marble Slabs Showcase (Dark Background) -->

      <div
        class="mt-9 sm:mt-11 max-w-5xl mx-auto rounded-2xl bg-[#181A1F]/88 border-2 border-[#4B5563]/45 p-5 sm:p-7 text-[#F9FAFB] shadow-md"
      >
        <div
          class="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E5E7EB]/15"
        >
          <span
            class="text-sm sm:text-base font-extrabold text-[#F9FAFB] tracking-normal"
          >
            {{ locale === "ar" ? "مجموعة مختارة" : "Curated Selection" }}
          </span>

          <span class="text-xs font-extrabold text-[#D1D5DB]">
            {{ slabs.length }} {{ locale === "ar" ? "خامات" : "slabs" }}
          </span>
        </div>

        <div class="pt-2 pb-2 px-1 sm:px-2">
          <div
            class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 sm:gap-y-6"
          >
            <button
              v-for="(slab, index) in slabs"
              :key="slab.id"
              type="button"
              @click="handleSlabClick(slab)"
              :aria-label="getSlabName(slab)"
              :style="{ zIndex: activeSlabId === slab.id ? 40 : index + 1 }"
              :class="[
                'slab-showcase-card tap-safe group relative aspect-square w-full rounded-xl overflow-hidden flex flex-col justify-end text-start border-2 shadow-[0_10px_20px_rgba(0,0,0,0.55)] cursor-pointer focus:outline-none',

                index % 2 === 1 ? '-ms-4 sm:-ms-5' : 'ms-0',

                activeSlabId === slab.id
                  ? 'is-slab-active scale-105 -translate-y-1 border-[#D1D5DB] shadow-[0_18px_30px_rgba(0,0,0,0.75)]'
                  : 'border-[#F3F4F6]/85',
              ]"
            >
              <img
                :src="slab.image"
                :alt="getSlabName(slab)"
                class="slab-img absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300"
              />

              <span
                aria-hidden="true"
                class="slab-overlay absolute inset-0 bg-gradient-to-t from-[#181A1F]/90 via-[#181A1F]/35 to-transparent opacity-0 transition-opacity duration-200"
              />

              <div
                class="slab-caption relative z-10 p-2.5 sm:p-3 opacity-0 translate-y-1.5 transition-all duration-200"
              >
                <span
                  class="block text-[11px] sm:text-xs font-extrabold text-[#F9FAFB] leading-snug tracking-normal drop-shadow-xs"
                >
                  {{ getSlabName(slab) }}
                </span>
              </div>
            </button>
          </div>
        </div>

        <div class="mt-6 flex justify-center">
          <button
            type="button"
            @click="handleViewMore"
            class="tap-safe inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#6B7280] hover:bg-[#808896] active:bg-[#E5E7EB] active:text-[#111214] text-[#111214] font-extrabold text-sm tracking-normal border border-[#9CA3AF]/50 shadow-md transition-all duration-200 cursor-pointer"
          >
            <span>{{ t("marble.viewMore") }}</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4"
              :class="locale === 'ar' ? 'rotate-180' : ''"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Core Marble, Granite & Waterjet Applications (Dark default -> Light hover/tap) -->

      <div
        class="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
      >
        <article
          v-for="app in applications"
          :key="app.key"
          @pointerdown="triggerAppTap(app.key)"
          :class="[
            'marble-card-surface tap-safe group rounded-2xl border-2 p-6 transition-all duration-300 shadow-sm cursor-pointer',

            activeAppKey === app.key
              ? 'is-card-active border-[#3A3F47]'
              : 'border-[#4B5563]/45',
          ]"
        >
          <div
            class="app-icon-box w-12 h-12 rounded-xl bg-[#6B7280] text-[#111214] flex items-center justify-center mb-5 transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                :d="app.icon"
              />
            </svg>
          </div>

          <h3
            class="app-title text-lg sm:text-xl font-extrabold text-[#F9FAFB] leading-[1.4] tracking-normal transition-colors duration-200"
          >
            {{ t(`marble.applications.${app.key}.title`) }}
          </h3>

          <p
            class="app-desc mt-2.5 text-sm sm:text-[15px] text-[#E5E7EB] leading-[1.75] font-bold tracking-normal transition-colors duration-200"
          >
            {{ t(`marble.applications.${app.key}.desc`) }}
          </p>
        </article>
      </div>

      <!-- Finishes Bar -->

      <div
        class="mt-10 pt-6 border-t border-[#3A3F47]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <span class="text-sm font-extrabold text-[#26292E] tracking-normal">
          {{ t("marble.finishesTitle") }}:
        </span>

        <div class="flex flex-wrap items-center gap-2.5">
          <span
            v-for="finish in $tm('marble.finishes')"
            :key="finish"
            class="marble-gray-hover tap-safe px-3.5 py-1.5 rounded-lg bg-[#E5E7EB]/85 border-2 border-[#3A3F47]/25 text-xs sm:text-sm font-extrabold text-[#26292E] transition-all duration-200"
          >
            {{ finish }}
          </span>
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

.slab-showcase-card {
  transition:
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 280ms ease,
    border-color 200ms ease;
}

/* Default card state: dark background image with light text */

.marble-card-surface {
  position: relative;

  background-image: var(--hover-bg);

  background-size: cover;

  background-position: center;

  background-repeat: no-repeat;

  background-color: #181a1f;

  color: #f9fafb;
}

/* Shared active/hover surface (Light background with dark text) */

.marble-card-surface.is-card-active {
  background-image: var(--site-bg);

  background-repeat: repeat;

  background-size: 420px 420px;

  background-position: top center;

  background-color: #e5e7eb;

  border-color: #3a3f47;

  color: #26292e;
}

.marble-card-surface.is-card-active .app-icon-box {
  background-color: #374151;

  color: #f9fafb;

  transform: scale(1.05);
}

.marble-card-surface.is-card-active .app-title {
  color: #26292e;
}

.marble-card-surface.is-card-active .app-desc {
  color: #3a3f47;
}

/* Active slab state on mobile tap */

.slab-showcase-card.is-slab-active .slab-img {
  transform: scale(1.05);
}

.slab-showcase-card.is-slab-active .slab-overlay,
.slab-showcase-card.is-slab-active .slab-caption {
  opacity: 1;

  transform: translateY(0);
}

/* Desktop hover only */

@media (hover: hover) and (pointer: fine) {
  .slab-showcase-card:hover {
    z-index: 40 !important;

    transform: scale(1.1) translateY(-0.375rem);

    border-color: #d1d5db;

    box-shadow: 0 18px 30px rgba(0, 0, 0, 0.75);
  }

  .slab-showcase-card:hover .slab-img {
    transform: scale(1.05);
  }

  .slab-showcase-card:hover .slab-overlay,
  .slab-showcase-card:hover .slab-caption {
    opacity: 1;

    transform: translateY(0);
  }

  .marble-card-surface:hover {
    background-image: var(--site-bg);

    background-repeat: repeat;

    background-size: 420px 420px;

    background-position: top center;

    background-color: #e5e7eb;

    border-color: #3a3f47;

    color: #26292e;
  }

  .marble-card-surface:hover .app-icon-box {
    background-color: #374151;

    color: #f9fafb;

    transform: scale(1.05);
  }

  .marble-card-surface:hover .app-title {
    color: #26292e;
  }

  .marble-card-surface:hover .app-desc {
    color: #3a3f47;
  }

  .marble-gray-hover:hover {
    background-color: #3a3f47;

    background-image: var(--hover-bg);

    background-size: cover;

    background-position: center;

    background-repeat: no-repeat;

    border-color: #26292e;

    color: #f3f4f6;
  }
}
</style>
