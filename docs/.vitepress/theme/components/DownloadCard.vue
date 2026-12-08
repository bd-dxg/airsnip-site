<script setup lang="ts">
import {
  DOWNLOAD_MIRROR_URL,
  DOWNLOAD_URL,
  MIRROR_PREFIX,
  RELEASES_URL,
  VERSION,
  downloadInfo,
} from '../../data/site'
import { fill, useCopy } from '../../data/copy'

const copy = useCopy()
const mirrorHost = new URL(MIRROR_PREFIX).host
</script>

<template>
  <div class="as-card as-download">
    <div class="as-download__actions">
      <a class="as-button" :href="DOWNLOAD_MIRROR_URL" target="_blank" rel="noopener">
        {{ fill(copy.download.mirrorLabel, { version: VERSION }) }}
      </a>
      <a class="as-button as-button--ghost" :href="DOWNLOAD_URL" target="_blank" rel="noopener">
        {{ copy.download.officialLabel }}
      </a>
    </div>
    <p class="as-download__meta">
      {{
        fill(copy.download.meta, {
          platform: downloadInfo.platform,
          portable: copy.download.portable,
          size: downloadInfo.packageSize,
        })
      }}
    </p>
    <p class="as-download__note">
      {{ fill(copy.download.note, { host: mirrorHost }) }}
    </p>
    <a class="as-download__alt" :href="RELEASES_URL" target="_blank" rel="noopener">
      {{ copy.download.allReleases }}
    </a>
  </div>
</template>
