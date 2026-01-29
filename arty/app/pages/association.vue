<template>
  <UPage>
    <UPageHeader :title="t('association.title')" />

    <!-- Creators banner -->
    <section class="banner rounded-lg overflow-hidden">
      <div class="banner-inner p-6">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-semibold">{{ t('association.creators.title') }}</h2>
          <p class="mt-2 opacity-80">{{ t('association.creators.description') }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="creator in creators"
            :key="creator.name"
            class="creator-card rounded-xl p-5"
          >
            <div class="flex flex-col sm:flex-row sm:items-center gap-4">
              <img
                :src="creator.img"
                :alt="creator.name"
                class="creator-avatar w-24 h-24 rounded-full object-cover"
              />
              <div class="min-w-0">
                <h3 class="text-lg font-semibold leading-tight">{{ creator.name }}</h3>
                <p class="opacity-80">{{ creator.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Wave divider between banner and teams -->
    <div class="wave-divider" aria-hidden="true" :style="waveDividerStyle(-1, 0)">
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path :d="getWavePath(0)" fill="currentColor"/>
      </svg>
    </div>

    <!-- Teams listing with alternating backgrounds and wave separators -->
    <div class="teams">
      <template v-for="(team, idx) in teams" :key="team.logo">
        <TeamSection
          :logo="team.logo"
          :description="team.text"
          :primaryColor="team.primary"
          :secondaryColor="team.secondary"
          :reverse="idx % 2 === 1"
        />

        <div v-if="idx < teams.length - 1" class="wave-divider" aria-hidden="true" :style="waveDividerStyle(idx, idx + 1)">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path :d="getWavePath(idx + 1)" fill="currentColor"/>
          </svg>
        </div>
      </template>
    </div>

  </UPage>
</template>

<script setup lang="ts">
const { t } = useI18n()
import TeamSection from '~/components/organisms/TeamSection.vue'

import kitMain from '~/assets/logo/poles/kit/ArtyKitMain.png'
import meetMain from '~/assets/logo/poles/meet/ArtyMeetMain.png'
import steMain from '~/assets/logo/poles/ste/Arty_steMain.png'
import waveMain from '~/assets/logo/poles/wave/ArtyWaveMain.png'

const creators = [
  { name: t('association.creators.name1'), role: t('association.creators.role1'), img: 'https://via.placeholder.com/160?text=Créatrice+1' },
  { name: t('association.creators.name2'), role: t('association.creators.role2'), img: 'https://via.placeholder.com/160?text=Créatrice+2' }
]

const teams = [
  { text: t('association.teams.meet'), logo: meetMain, primary: 'var(--color-arty-meet-100)', secondary: 'var(--color-arty-meet-700)' },
  { text: t('association.teams.kit'), logo: kitMain, primary: 'var(--color-arty-kit-100)', secondary: 'var(--color-arty-kit-700)' },
  { text: t('association.teams.ste'), logo: steMain, primary: 'var(--color-ste-500)', secondary: 'var(--color-ste-900)' },
  { text: t('association.teams.wave'), logo: waveMain, primary: 'var(--color-wave-100)', secondary: 'var(--color-wave-700)' }
]

// Multiple wave path variants so each divider can look different.
const wavePaths: string[] = [
  // gentle curve
  'M0,30 C360,120 1080,-30 1440,60 L1440 100 L0 100 Z',
  // deeper rolling wave
  'M0,50 C240,0 480,100 720,60 C960,20 1200,80 1440,40 L1440 100 L0 100 Z',
  // symmetric hills
  'M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440 100 L0 100 Z',
  // small ripples
  'M0,35 C180,10 360,60 540,40 C720,20 900,70 1080,35 C1260,0 1440,60 1440,60 L1440 100 L0 100 Z'
]

// Shuffle to vary order on each render (preview randomness)
function shuffle<T>(arr: T[]) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = a[i]!
    a[i] = a[j]!
    a[j] = tmp
  }
  return a
}

const shuffledWavePaths = shuffle(wavePaths)

const getWavePath = (idx: number) => shuffledWavePaths[idx % shuffledWavePaths.length]



// Returns inline style for a divider using the teams' colors:
// - background: previous team's `primary`
// - color (SVG fill): next team's `secondary` (falls back to `primary`)
// Defaults to white when indices are absent.
const waveDividerStyle = (prevIdx: number | null | undefined, nextIdx: number | null | undefined) => {
  const prevPrimary = (typeof prevIdx === 'number' && prevIdx >= 0 && teams[prevIdx]) ? teams[prevIdx].primary : '#ffffff'
  const nextColor = (typeof nextIdx === 'number' && nextIdx >= 0 && teams[nextIdx]) ? (teams[nextIdx].primary || teams[nextIdx].primary) : '#ffffff'
  return {
    color: nextColor,
    background: prevPrimary
  }
}
</script>

<style scoped>
.banner { background: #ffffff; box-shadow: 0 8px 24px rgba(10,9,12,0.06); }
/* On small screens the inner containers are full width; on larger screens they occupy 60% and are centered */
.banner-inner { width: 100%; margin: 0 auto; }
.creator-card { background: var(--color-secondary-100); box-shadow: 0 8px 24px rgba(10,9,12,0.06); }
.team-section { padding: 3rem 0; width: 100%; }
.team-inner { width: 100%; margin: 0 auto; padding: 0 1.25rem; }
.wave-divider {
  width: 100%;
  line-height: 0;
  overflow: hidden;
}

.wave-divider svg {
  display: block;
  width: 100%;
  height: 64px;
  /* Prevent occasional 1px seams at some zoom levels due to subpixel rounding */
  transform: translateY(1px);
}
.wave-to-gray { color: #f7fafc; }
.wave-to-white { color: #ffffff; }

@media (min-width: 768px) {
  .banner-inner { padding: 2rem 0; }
}

@media (min-width: 1024px) {
  .banner-inner,
  .team-inner {
    width: 60%;
    max-width: 1100px;
    margin: 0 auto;
  }
}
</style>
