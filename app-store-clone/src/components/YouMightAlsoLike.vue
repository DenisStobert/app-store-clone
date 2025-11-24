<script setup>
import { inject, computed } from 'vue'

const secondaryData = inject('secondaryData')
const apps = computed(() => secondaryData.value?.alsoLike || [])
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-[22px] font-bold text-black dark:text-white">You Might Also Like</h2>
      <button class="text-[#0a84ff] text-[17px] active:opacity-50">See All</button>
    </div>

    <div class="overflow-x-auto no-scrollbar flex gap-3 snap-x -mx-5 px-5 pb-2">
      <div 
        v-for="(app, index) in apps" 
        :key="index"
        class="flex-none w-[100px] snap-start flex flex-col gap-2"
      >
        <img :src="app.icon" class="w-[100px] h-[100px] rounded-[22px] border border-zinc-100 dark:border-zinc-800" />
        <div class="flex flex-col">
          <span class="text-[13px] font-medium text-black dark:text-white truncate leading-tight">{{ app.name }}</span>
          <span class="text-[12px] text-zinc-500 dark:text-zinc-400 truncate">{{ app.category }}</span>
        </div>
        <button class="bg-zinc-100 dark:bg-zinc-800 text-[#0a84ff] font-bold text-[13px] rounded-full py-1 px-3 active:scale-95 transition-transform">
          Get
        </button>
      </div>
    </div>
  </div>
</template>
