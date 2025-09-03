# Proxa Mobile App

E2E payment service 


## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/            # Simplified shadcn/ui components
│   │   ├── button.tsx # Simple Button component
│   │   ├── card.tsx   # Card + CardContent only
│   │   └── switch.tsx # Switch component
│   ├── Header.tsx     # App header with title and settings
│   ├── BalanceCard.tsx # Available balance display
│   ├── QuickActions.tsx # Send/Request money actions
│   ├── AutopaySection.tsx # Autopay management
│   └── BottomNavigation.tsx # Bottom navigation bar
├── pages/              # Page components
│   └── ProxaMobileApp.tsx # Main app page
├── lib/                # Utility functions
│   └── utils.ts       # Tailwind class merging
└── index.css           # Global styles and Tailwind directives
```



Directions:
1. npm install
1. npm run dev 
