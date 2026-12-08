<script setup lang="ts">
import { computed } from 'vue'
import { stats } from '../../data/site'
import { useCopy, useLocalePrefix } from '../../data/copy'
import CountUp from './CountUp.vue'
import Reveal from './Reveal.vue'

const copy = useCopy()
const prefix = useLocalePrefix()

/** 数值来自 site.ts，label / note / 个别单位来自文案层 */
const rows = computed(() =>
  stats.map((fact) => {
    const text = copy.value.stats[fact.key]
    return {
      key: fact.key,
      value: fact.value,
      unit: text?.unit ?? fact.unit,
      label: text?.label ?? fact.key,
      note: text?.note ?? '',
    }
  }),
)
</script>

<template>
  <section class="as-section" aria-labelledby="as-stats-title">
    <Reveal as="h2" id="as-stats-title" class="as-section__title">
      {{ copy.sections.statsTitle }}
    </Reveal>
    <Reveal as="p" class="as-section__lead" :delay="60">
      {{ copy.sections.statsLead }}
    </Reveal>
    <div class="as-stats">
      <Reveal v-for="(stat, index) in rows" :key="stat.key" :delay="index * 70" class="as-card as-stat">
        <p class="as-stat__value">
          <CountUp :value="stat.value" />
          <span class="as-stat__unit">{{ stat.unit }}</span>
        </p>
        <p class="as-stat__label">{{ stat.label }}</p>
        <p class="as-stat__note">{{ stat.note }}</p>
      </Reveal>
    </div>
    <Reveal as="p" class="as-footnote" :delay="80">
      {{ copy.statsFootnote }}
      <a :href="`${prefix}/about/performance`">{{ copy.sections.statsMethodLink }}</a>
    </Reveal>
  </section>
</template>
