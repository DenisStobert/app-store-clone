let cache = null
let loadingPromise = null

export async function useSecondaryData() {
  if (cache) return cache

  if (!loadingPromise) {
    loadingPromise = import('./appData.secondary.js').then(m => {
      cache = m.secondaryData
      return cache
    })
  }

  return loadingPromise
}
