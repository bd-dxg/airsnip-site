<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import Capabilities from './components/Capabilities.vue'
import DemoStage from './components/DemoStage.vue'
import DownloadCard from './components/DownloadCard.vue'
import ProductTour from './components/ProductTour.vue'
import ReleaseNotes from './components/ReleaseNotes.vue'
import Reveal from './components/Reveal.vue'
import StatsGrid from './components/StatsGrid.vue'
import { ISSUES_URL, LICENSE_URL, REPO_URL, THIRD_PARTY_URL } from '../data/site'
import { useCopy, useLocalePrefix } from '../data/copy'

const { Layout } = DefaultTheme

const copy = useCopy()
const prefix = useLocalePrefix()
</script>

<template>
  <Layout>
    <template #home-hero-after>
      <DemoStage />
    </template>

    <template #home-features-before>
      <ReleaseNotes />
    </template>

    <template #home-features-after>
      <StatsGrid />

      <Capabilities />

      <section class="as-section" aria-labelledby="as-reasons-title">
        <Reveal as="h2" id="as-reasons-title" class="as-section__title">
          {{ copy.sections.reasonsTitle }}
        </Reveal>
        <ul class="as-reasons">
          <Reveal
            v-for="(reason, index) in copy.sections.reasons"
            :key="reason.title"
            as="li"
            :delay="index * 70"
            class="as-reason"
          >
            <h3 class="as-reason__title">{{ reason.title }}</h3>
            <p class="as-reason__text">{{ reason.text }}</p>
          </Reveal>
        </ul>
      </section>

      <ProductTour />

      <section class="as-section" aria-labelledby="as-open-source-title">
        <Reveal as="h2" id="as-open-source-title" class="as-section__title">
          {{ copy.sections.ossTitle }}
        </Reveal>
        <Reveal as="div" class="as-open-source" :delay="60">
          <p>
            {{ copy.sections.ossLicenseIntro }}
            <a :href="LICENSE_URL" target="_blank" rel="noopener">{{ copy.sections.ossLicenseText }}</a>{{ copy.sections.ossLicenseMid }}
            <a :href="REPO_URL" target="_blank" rel="noopener">{{ copy.sections.ossRepoText }}</a>{{ copy.sections.ossLicenseOutro }}
            <a :href="THIRD_PARTY_URL" target="_blank" rel="noopener">{{ copy.sections.ossThirdPartyText }}</a>{{ copy.sections.ossLicenseEnd }}
          </p>
          <p>
            {{ copy.sections.ossStackIntro }}
            <a :href="ISSUES_URL" target="_blank" rel="noopener">{{ copy.sections.ossIssuesText }}</a>{{ copy.sections.ossStackOutro }}
          </p>
        </Reveal>
      </section>

      <section class="as-section as-section--last" aria-labelledby="as-download-title">
        <Reveal as="h2" id="as-download-title" class="as-section__title">
          {{ copy.sections.downloadTitle }}
        </Reveal>
        <Reveal as="div" :delay="60">
          <DownloadCard />
          <p class="as-footnote">
            {{ copy.sections.downloadFootnote }}
            <a :href="`${prefix}/guide/getting-started`">{{ copy.sections.gettingStartedText }}</a
            >{{ copy.sections.downloadFootnoteEnd }}
          </p>
        </Reveal>
      </section>
    </template>
  </Layout>
</template>
