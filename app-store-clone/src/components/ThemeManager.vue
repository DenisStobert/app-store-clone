<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const theme = ref('system') // 'light', 'dark', 'system'
const isDark = ref(false)

const applyTheme = () => {
  const root = document.documentElement
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  let shouldBeDark = false
  if (theme.value === 'dark') shouldBeDark = true
  else if (theme.value === 'light') shouldBeDark = false
  else shouldBeDark = systemDark

  isDark.value = shouldBeDark
  
  if (shouldBeDark) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

const toggleTheme = () => {
  if (theme.value === 'system') {
    theme.value = isDark.value ? 'light' : 'dark'
  } else {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  localStorage.setItem('user-theme', theme.value)
  applyTheme()
}

const handleSystemChange = (e) => {
  if (theme.value === 'system') {
    applyTheme()
  }
}

onMounted(() => {
  // Load saved preference
  const savedTheme = localStorage.getItem('user-theme')
  if (savedTheme) {
    theme.value = savedTheme
  }
  
  // Initial apply
  applyTheme()
  
  // Listen for system changes
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', handleSystemChange)
  
  onUnmounted(() => {
    mediaQuery.removeEventListener('change', handleSystemChange)
  })
})
</script>

<template>
  <button 
    @click="toggleTheme"
    class="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white/90 dark:bg-zinc-800/90 shadow-lg backdrop-blur-md flex items-center justify-center text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 active:scale-95 transition-all"
    aria-label="Toggle Theme"
  >
    <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
    <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  </button>
</template>
