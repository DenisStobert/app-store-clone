import { Star, User, Globe, HardDrive } from 'lucide-vue-next'

// Critical data for initial paint - loads immediately
export const criticalData = {
    header: {
        title: "Cut the Rope",
        subtitle: "Puzzle • Strategy • Casual",
        icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMTgiIGhlaWdodD0iMTE4IiB2aWV3Qm94PSIwIDAgMTE4IDExOCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQxIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzRmNDZlNTtzdG9wLW9wYWNpdHk6MSIgLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojOWI1OWI2O3N0b3Atb3BhY2l0eToxIiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjExOCIgaGVpZ2h0PSIxMTgiIHJ4PSIyNiIgcnk9IjI2IiBmaWxsPSJ1cmwoI2dyYWQxKSIgLz4KICA8Y2lyY2xlIGN4PSI1OSIgY3k9IjU5IiByPSIzMCIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuMiIgLz4KICA8cGF0aCBkPSJNNTkgMzhMNjUgNThINzZMNjcgNjVMNzAgODVMNTkgNzVMNDggODVMNTEgNjVMNDIgNThINTlMMzggNTlMNTkgMzhaIiBmaWxsPSIjZmZmZmZmIiAvPgo8L3N2Zz4=",
        publisher: "ZeptoLab UK Limited",
        hasInAppPurchases: true
    },

    infoScroll: [
        { label: '49K RATINGS', value: '4.7', sub: '★★★★★', type: 'rating' },
        { label: 'AGE', value: '4+', sub: 'Years Old', type: 'age' },
        { label: 'CHART', value: 'No.69', sub: 'Puzzle', type: 'chart' },
        { label: 'DEVELOPER', value: 'ZeptoLab', subLabel: 'UK Limited', icon: User },
        { label: 'LANGUAGE', value: 'EN', subLabel: '+ 9 More', icon: Globe },
        { label: 'SIZE', value: '373.8', subLabel: '8 MB', icon: HardDrive },
    ],

    // Only load first screenshot for initial paint
    gallery: [
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=1200&fit=crop'
    ],

    description: "Cut the Rope, catch a star, and feed Om Nom candy in this award-winning game!\n\nA mysterious package has arrived, and the little monster inside has only one request... CANDY! Collect gold stars, discover hidden prizes and unlock exciting new levels in this addictively fun, award-winning, physics-based game.",

    // Basic rating info (detailed breakdown loads later)
    ratings: {
        score: "4.7",
        count: "49K Ratings",
        breakdown: null // Will be loaded with secondary data
    }
}
