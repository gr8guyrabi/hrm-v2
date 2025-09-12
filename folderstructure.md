my-next-app/
│
├── app/ # Only routes, layouts, pages
│ ├── page.tsx # Root page
│ ├── layout.tsx # Global layout (Header/Footer)
│ ├── dashboard/
│ │ └── page.tsx # Dashboard page
│ ├── login/
│ │ └── page.tsx # Login page
│ └── api/ # Route handlers
│ ├── auth/
│ │ └── route.ts # Login/logout API
│ └── users/
│ └── route.ts # User API endpoints
│
├── features/ # Domain-specific feature modules
│ ├── auth/
│ │ ├── components/ # Feature-specific UI
│ │ │ ├── LoginForm.tsx
│ │ │ └── RegisterForm.tsx
│ │ ├── hooks/
│ │ │ └── useAuth.ts
│ │ ├── services/
│ │ │ └── authService.ts
│ │ ├── types.ts
│ │ └── constants.ts
│ │
│ ├── dashboard/
│ │ ├── components/
│ │ │ ├── Sidebar.tsx
│ │ │ └── Widget.tsx
│ │ ├── hooks/
│ │ │ └── useDashboardData.ts
│ │ ├── services/
│ │ │ └── dashboardService.ts
│ │ └── types.ts
│ │
│ └── users/
│ ├── components/
│ │ ├── UserList.tsx
│ │ └── UserCard.tsx
│ ├── hooks/
│ │ └── useUsers.ts
│ ├── services/
│ │ └── userService.ts
│ └── types.ts
│
├── tasks/ # Server-side scripts / cron jobs
│ ├── sendEmails.ts
│ ├── cleanupOldData.ts
│ └── generateReports.ts
│
├── shared/ # Shared modules between app & features
│ ├── components/
│ │ ├── ui/
│ │ │ ├── Button.tsx
│ │ │ ├── Input.tsx
│ │ │ └── Modal.tsx
│ │ └── layout/
│ │ ├── Header.tsx
│ │ └── Footer.tsx
│ ├── hooks/
│ │ ├── useDebounce.ts
│ │ └── useFetch.ts
│ ├── lib/
│ │ ├── apiClient.ts
│ │ └── dateUtils.ts
│ └── types/
│ └── global.ts
│
├── context/ # React context providers
│ └── AuthContext.tsx
│
├── store/ # Global state management (Redux, Zustand)
│ └── store.ts
│
├── styles/ # Global CSS, Tailwind config
│ ├── globals.css
│ └── tailwind.config.js
│
├── public/ # Static assets (images, fonts)
│ └── logo.png
│
├── prisma/ # Prisma schema & client
│ ├── schema.prisma
│ └── client.ts
│
├── tests/ # Unit & integration tests
│ ├── auth.test.ts
│ └── dashboard.test.ts
│
├── next.config.js
├── tsconfig.json
└── package.json
