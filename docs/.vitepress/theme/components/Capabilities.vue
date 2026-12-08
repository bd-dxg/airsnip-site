<script setup lang="ts">
import { useCopy, fill } from '../../data/copy'
import Reveal from './Reveal.vue'

const copy = useCopy()
</script>

<template>
  <section class="as-section" aria-labelledby="as-caps-title">
    <Reveal as="h2" id="as-caps-title" class="as-section__title">
      {{ copy.sections.capsTitle }}
    </Reveal>
    <Reveal as="p" class="as-section__lead" :delay="60">
      {{ copy.sections.capsLead }}
    </Reveal>
    <ol class="as-caps">
      <Reveal
        v-for="(cap, index) in copy.capabilities"
        :key="cap.title"
        as="li"
        :delay="index * 70"
        class="as-cap"
      >
        <p class="as-cap__index" aria-hidden="true">{{ cap.index }}</p>
        <h3 class="as-cap__title">{{ cap.title }}</h3>
        <p class="as-cap__text">{{ cap.text }}</p>
        <a class="as-cap__link" href="#as-demo">{{ fill(cap.link, { keys: cap.keys }) }}</a>
      </Reveal>
    </ol>
  </section>
</template>
