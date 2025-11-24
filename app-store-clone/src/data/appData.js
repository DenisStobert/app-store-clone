// Compatibility layer that merges critical + secondary data
// Maintains backward compatibility with existing code
import { criticalData } from './appData.critical.js'

// Export critical data immediately
export { criticalData }

// Function to load secondary data asynchronously
let secondaryDataCache = null

export async function loadSecondaryData() {
    if (secondaryDataCache) {
        return secondaryDataCache
    }

    const { secondaryData } = await import('./appData.secondary.js')
    secondaryDataCache = secondaryData
    return secondaryData
}

// Legacy export: combine critical + secondary (for backward compatibility)
// WARNING: This loads ALL data synchronously - use with caution
export const appData = await (async () => {
    const secondary = await loadSecondaryData()

    return {
        ...criticalData,
        gallery: [...criticalData.gallery, ...secondary.galleryRest],
        whatsNew: secondary.whatsNew,
        ratings: {
            ...criticalData.ratings,
            breakdown: secondary.ratingsBreakdown
        },
        reviews: secondary.reviews,
        events: secondary.events,
        information: secondary.information,
        links: secondary.links,
        supports: secondary.supports,
        alsoLike: secondary.alsoLike
    }
})()
