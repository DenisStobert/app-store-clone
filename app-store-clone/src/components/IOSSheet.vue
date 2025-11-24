<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  title: String
})

const emit = defineEmits(['close'])

const isVisible = ref(false)
const isActive = ref(false)

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    isVisible.value = true
    document.body.style.overflow = 'hidden'
    // Wait for mount then animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        isActive.value = true
      })
    })
  } else {
    isActive.value = false
    document.body.style.overflow = ''
    // Wait for animation out then unmount
    setTimeout(() => {
      isVisible.value = false
    }, 500)
  }
})
</script>

<template>
  <Teleport to="body">
    <div v-if="isVisible" class="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      <!-- Backdrop -->
      <div 
        class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
        :class="isActive ? 'opacity-100' : 'opacity-0'"
        @click="emit('close')"
      ></div>

      <!-- Sheet -->
      <div 
        class="bg-white dark:bg-zinc-900 w-full max-w-2xl h-[90vh] sm:h-[80vh] rounded-t-[20px] sm:rounded-[20px] shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col overflow-hidden"
        :class="isActive ? 'translate-y-0 scale-100' : 'translate-y-full sm:translate-y-10 sm:scale-95 sm:opacity-0'"
      >
        <!-- Header -->
        <div class="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 shrink-0 relative">
          <h2 class="text-lg font-bold text-zinc-900 dark:text-white">{{ title }}</h2>
          <button 
            @click="emit('close')"
            class="w-8 h-8 flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <!-- Drag Handle (Mobile only visual) -->
          <div class="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full sm:hidden"></div>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-y-auto p-5 no-scrollbar">
          <slot></slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>
