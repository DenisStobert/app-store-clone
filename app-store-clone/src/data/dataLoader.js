// Helper to load secondary data asynchronously
export async function loadSecondaryData() {
    const { secondaryData } = await import('./appData.secondary.js')
    return secondaryData
}
