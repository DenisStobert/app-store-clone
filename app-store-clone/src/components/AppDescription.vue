<script setup>
import { ref } from 'vue'
import { criticalData } from '../data/appData.critical'

const isExpanded = ref(false)
</script>

<template>
  <div class="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800/50">
    <div class="relative">
      <p 
        class="text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 transition-all duration-300 whitespace-pre-line"
        :class="isExpanded ? '' : 'line-clamp-3'"
      >
        {{ criticalData.description }}
      </p>
      <div
        v-if="!isExpanded"
        class="absolute inset-x-0 bottom-0 h-10 flex items-end justify-end pointer-events-none"
      >
        <div
          class="pointer-events-auto px-2 py-1 bg-gradient-to-t from-white via-white/90 to-transparent
                 dark:from-black dark:via-black/90"
        >
          <button
            @click="isExpanded = true"
            class="text-[15px] font-medium text-[#0a84ff] active:opacity-60"
          >
            more
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
