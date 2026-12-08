<script setup lang="ts">
import { computed } from 'vue'
import { useCopy } from '../../data/copy'
import type { Scope } from '../../data/copy/types'

const props = defineProps<{ scope?: Scope }>()

const copy = useCopy()

const rows = computed(() =>
  props.scope ? copy.value.shortcuts.filter((item) => item.scope === props.scope) : copy.value.shortcuts,
)

const caption = computed(() =>
  props.scope ? copy.value.scopeTitles[props.scope] : copy.value.table.caption,
)
</script>

<template>
  <div class="as-table-wrap">
    <table>
      <caption class="as-sr-only">
        {{ caption }}
      </caption>
      <thead>
        <tr>
          <th scope="col">{{ copy.table.keys }}</th>
          <th scope="col">{{ copy.table.action }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in rows" :key="`${row.scope}-${index}`">
          <td class="as-table-wrap__keys">
            <template v-for="(key, keyIndex) in row.keys" :key="key">
              <span v-if="keyIndex > 0" class="as-key-join" aria-hidden="true">+</span>
              <kbd>{{ key }}</kbd>
            </template>
          </td>
          <td>{{ row.action }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
