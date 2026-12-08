<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from 'vue'
import { screenshots } from '../../data/site'
import { useCopy } from '../../data/copy'
import Reveal from './Reveal.vue'

const copy = useCopy()
/** 图片路径与尺寸在 site.ts，标题 / 说明 / alt 在文案层 */
const shots = computed(() =>
  screenshots.map((shot) => ({ ...shot, ...copy.value.screenshots[shot.id] })),
)

const activeIndex = ref(0)
const active = computed(() => shots.value[activeIndex.value])
/** 容器比例锁在首张（覆盖层）：同容器切图不跳高，设置页截图居中留白 */
const stageRatio = `${screenshots[0].width} / ${screenshots[0].height}`
const tabRefs = ref<Array<HTMLButtonElement | null>>([])

function setTabRef(el: Element | ComponentPublicInstance | null, index: number): void {
  tabRefs.value[index] = el instanceof HTMLButtonElement ? el : null
}

function select(index: number): void {
  activeIndex.value = index
}

function onKeydown(event: KeyboardEvent, index: number): void {
  const last = screenshots.length - 1
  let next = index
  if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return
  event.preventDefault()
  activeIndex.value = next
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <section class="as-section" aria-labelledby="as-tour-title">
    <Reveal as="h2" id="as-tour-title" class="as-section__title">
      {{ copy.sections.tourTitle }}
    </Reveal>
    <Reveal as="p" class="as-section__lead" :delay="60">
      {{ copy.sections.tourLead }}
    </Reveal>

    <div class="as-tour">
      <div class="as-tour__tabs" role="tablist" :aria-label="copy.sections.tourTabsAria">
        <button
          v-for="(shot, index) in shots"
          :id="`as-tab-${shot.id}`"
          :key="shot.id"
          :ref="(el) => setTabRef(el, index)"
          type="button"
          role="tab"
          class="as-tour__tab"
          :aria-selected="index === activeIndex"
          :aria-controls="`as-panel-${shot.id}`"
          :tabindex="index === activeIndex ? 0 : -1"
          @click="select(index)"
          @keydown="onKeydown($event, index)"
        >
          {{ shot.title }}
        </button>
      </div>

      <div
        class="as-tour__stage as-window"
        :style="{ aspectRatio: stageRatio }"
      >
        <Transition name="as-fade-shift" mode="out-in">
          <div
            :id="`as-panel-${active.id}`"
            :key="active.id"
            class="as-tour__panel"
            role="tabpanel"
            :aria-labelledby="`as-tab-${active.id}`"
            tabindex="0"
          >
            <img
              :src="active.src"
              :alt="active.alt"
              :width="active.width"
              :height="active.height"
              :loading="activeIndex === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>
        </Transition>
      </div>

      <p class="as-tour__caption">{{ active.caption }}</p>
    </div>
  </section>
</template>
