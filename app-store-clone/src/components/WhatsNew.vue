<script setup>
import { ref, inject, computed } from 'vue'
import IOSSheet from './IOSSheet.vue'

const showFull = ref(false)
const showHistory = ref(false)

const secondaryData = inject('secondaryData')

const whatsNew = computed(() => secondaryData.value?.whatsNew || {
  version: '...',
  date: '...',
  notes: 'Loading...'
})

// Use history from data or fallback to current version
const history = computed(() => secondaryData.value?.whatsNew?.history || [
  { version: whatsNew.value.version, date: whatsNew.value.date, notes: whatsNew.value.notes }
])
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-[22px] font-bold text-black dark:text-white">What's New</h2>
      <button 
        class="text-[#0a84ff] text-[17px] active:opacity-50"
        @click="showHistory = true"
      >
        Version History
      </button>
    </div>

    <div class="flex items-center justify-between mb-3">
      <span class="text-[15px] text-zinc-500 dark:text-zinc-400">{{ whatsNew.version }}</span>
      <span class="text-[15px] text-zinc-500 dark:text-zinc-400">{{ whatsNew.date }}</span>
    </div>

    <div class="relative">
      <p 
        class="text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-line"
        :class="{ 'line-clamp-3': !showFull }"
      >
        {{ whatsNew.notes }}
      </p>
      
      <button 
        v-if="!showFull"
        @click="showFull = true"
        class="absolute bottom-0 right-0 pl-8 pr-0 bg-gradient-to-r from-transparent via-white to-white dark:via-black dark:to-black text-[#0a84ff] text-[15px]"
      >
        more
      </button>
    </div>

    <IOSSheet :isOpen="showHistory" title="Version History" @close="showHistory = false">
      <div class="divide-y divide-zinc-100 dark:divide-zinc-800">
        <div v-for="(item, index) in history" :key="index" class="py-4 first:pt-0">
          <div class="flex justify-between items-baseline mb-2">
            <span class="font-bold text-zinc-900 dark:text-white">Version {{ item.version }}</span>
            <span class="text-zinc-400 text-sm">{{ item.date }}</span>
          </div>
          <p class="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
            {{ item.notes }}
          </p>
        </div>
      </div>
    </IOSSheet>
  </div>
</template>
