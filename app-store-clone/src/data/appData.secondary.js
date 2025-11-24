import { Gamepad2, ShieldCheck, Users, Globe } from 'lucide-vue-next'

// Secondary data - loads after initial paint via dynamic import
export const secondaryData = {
    // Remaining screenshots (first one is in critical data)
    galleryRest: [
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1557672199-6a8f5e23b7ca?w=800&h=1200&fit=crop'
    ],

    whatsNew: {
        version: "Version 2.5.0",
        date: "2d ago",
        notes: "Om Nom is back with new adventures! In this update:\n• 50 new levels in the Magic Box\n• New hidden costumes to collect\n• Improved performance and bug fixes\n\nThanks for playing!",
        history: [
            { version: "Version 2.5.0", date: "2d ago", notes: "Om Nom is back with new adventures! In this update:\n• 50 new levels in the Magic Box\n• New hidden costumes to collect\n• Improved performance and bug fixes\n\nThanks for playing!" },
            { version: "Version 2.4.0", date: "1mo ago", notes: "Various bug fixes and improvements." }
        ]
    },

    // Detailed rating breakdown
    ratingsBreakdown: [0.8, 0.15, 0.03, 0.01, 0.01], // 5 to 1 star percentages

    reviews: [
        {
            id: 1,
            title: "Nostalgia!",
            date: "2y ago",
            user: "Gamer123",
            rating: 5,
            text: "I remember playing this years ago. Still as fun as ever! The physics are great and Om Nom is adorable.",
            response: {
                date: "2y ago",
                text: "Thank you for your kind words! We are happy to hear that you are enjoying the game."
            }
        },
        {
            id: 2,
            title: "Great puzzle game",
            date: "1y ago",
            user: "PuzzleFan",
            rating: 5,
            text: "Challenging levels but very rewarding. Perfect for short breaks."
        },
        {
            id: 3,
            title: "Too hard later on",
            date: "3y ago",
            user: "CasualPlayer",
            rating: 4,
            text: "Fun at first but gets really difficult in the later boxes. Needs more hints."
        }
    ],

    events: {
        title: "Om Nom's Candy Party",
        subtitle: "Happening Now",
        description: "Join the sweetest celebration of the year! New levels and costumes.",
        image: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iMTAwMCIgdmlld0JveD0iMCAwIDgwMCAxMDAwIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZXZlbnRncmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFhMmE2YztzdG9wLW9wYWNpdHk6MSIgLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYjIxZjFmO3N0b3Atb3BhY2l0eToxIiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSJ1cmwoI2V2ZW50Z3JhZCkiIC8+CiAgPGNpcmNsZSBjeD0iNDAwIiBjeT0iNDAwIiByPSIyMDAiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjEiIC8+CiAgPHBhdGggZD0iTTQwMCAyMDBMNDUwIDM1MEg2MDBMNDc1IDQ1MEw1MjUgNjAwTDQwMCA1MDBMMjc1IDYwMEwzMjUgNDUwTDIwMCAzNTBIMzUwTDQwMCAyMDBaIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC4yIiAvPgo8L3N2Zz4=",
        details: "Get ready for the biggest candy feast ever! Om Nom has invited all his friends for a special celebration.\n\n• 50 New Levels\n• Exclusive Party Costumes\n• Special Golden Candy rewards"
    },

    information: [
        { label: 'Provider', value: 'ZeptoLab UK Limited' },
        { label: 'Size', value: '373.8 MB' },
        { label: 'Category', value: 'Games' },
        { label: 'Compatibility', value: 'Works on this iPhone' },
        { label: 'Languages', value: 'English and 9 more' },
        { label: 'Age Rating', value: '4+' },
        { label: 'Copyright', value: '© 2024 ZeptoLab' },
    ],

    links: [
        { label: 'Developer Website', icon: Globe },
        { label: 'Privacy Policy', icon: ShieldCheck },
        { label: 'Licence Agreement', icon: Users },
    ],

    supports: [
        { label: 'Game Center', icon: Gamepad2 },
        { label: 'Family Sharing', icon: Users },
    ],

    alsoLike: [
        { name: 'Cut the Rope 2', category: 'Puzzle', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiM0Q0FGNTAiLz48dGV4dCB4PSI1MCIgeT0iNjAiIGZvbnQtc2l6ZT0iNTAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj4yPC90ZXh0Pjwvc3ZnPg==' },
        { name: 'King of Thieves', category: 'Strategy', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiMzRjUxQjUiLz48dGV4dCB4PSI1MCIgeT0iNjAiIGZvbnQtc2l6ZT0iNTAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5LPC90ZXh0Pjwvc3ZnPg==' },
        { name: 'CATS: Crash Arena', category: 'Action', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNFNTkxRTYiLz48dGV4dCB4PSI1MCIgeT0iNjAiIGZvbnQtc2l6ZT0iNTAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5DPC90ZXh0Pjwvc3ZnPg==' },
        { name: 'Om Nom: Run', category: 'Arcade', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNGRjk4MDAiLz48dGV4dCB4PSI1MCIgeT0iNjAiIGZvbnQtc2l6ZT0iNTAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5SPC90ZXh0Pjwvc3ZnPg==' },
    ]
}
