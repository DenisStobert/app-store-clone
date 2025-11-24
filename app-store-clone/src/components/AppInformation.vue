<script setup>
import { ChevronDown, ChevronUp } from 'lucide-vue-next'
import { ref, inject, computed, watch } from 'vue'

const secondaryData = inject('secondaryData')

const infoItems = ref([])
const links = computed(() => secondaryData.value?.links || [])

watch(() => secondaryData.value, (newData) => {
  if (newData?.information) {
    infoItems.value = newData.information.map(item => ({ ...item, expanded: false }))
  }
}, { immediate: true })

const toggleExpand = (index) => {
  if (infoItems.value[index].label === 'Compatibility' || infoItems.value[index].label === 'Languages') {
    infoItems.value[index].expanded = !infoItems.value[index].expanded
  }
}
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <h2 class="text-[22px] font-bold text-black dark:text-white mb-4">Information</h2>
    
    <div class="flex flex-col gap-4">
      <div 
        v-for="(item, index) in infoItems" 
        :key="index" 
        class="flex justify-between py-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0 cursor-pointer"
        @click="toggleExpand(index)"
      >
        <span class="text-[15px] text-zinc-500 dark:text-zinc-400">{{ item.label }}</span>
        <div class="flex items-center gap-1 text-right">
          <span class="text-[15px] text-black dark:text-white font-medium max-w-[200px] truncate">
             {{ item.value }}
          </span>
          <component 
            v-if="item.label === 'Compatibility' || item.label === 'Languages'"
            :is="item.expanded ? ChevronUp : ChevronDown" 
            class="w-4 h-4 text-zinc-400"
          />
        </div>
      </div>
      
      <!-- Links -->
      <div class="flex flex-col gap-4 mt-2">
         <div v-for="(link, i) in links" :key="i" class="flex items-center justify-between py-2 cursor-pointer active:opacity-50">
            <span class="text-[15px] text-[#0a84ff]">{{ link.label }}</span>
            <component :is="link.icon" class="w-5 h-5 text-[#0a84ff]" />
         </div>
      </div>
    </div>
  </div>
</template>
