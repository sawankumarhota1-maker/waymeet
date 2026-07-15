# NALCO Meeting Room Booking System

A complete React + TypeScript application for managing meeting room bookings, built with Vite and styled with Tailwind CSS.

## ✨ Features

- **Authentication**: Login system with role-based access
- **Dashboard**: KPI metrics and recent bookings overview
- **Meeting Rooms**: Browse and view all available rooms
- **Book Room**: Easy booking form with time selection
- **My Bookings**: View all your reservations
- **Notifications**: Real-time notification center
- **Admin Panel**: Comprehensive management interface with 7 tabs:
  - Rooms Management
  - Employees Management
  - Bookings Overview
  - Facilities Tracking
  - Floors Management
  - Role Permissions
  - Holidays Management
- **Reports**: Analytics and utilization reports

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Start Development Server**

```bash
npm run dev
```

The app will open automatically at `http://localhost:5173`

### Demo Credentials

- **Employee ID**: `E001`
- **Password**: `any`

## 🛠️ Development

### Project Structure

```
src/
├── app/
│   ├── App.tsx                 # Main app component
│   ├── routes.tsx              # Route configuration
│   ├── context/
│   │   └── AppContext.tsx      # Global state management
│   ├── data/
│   │   └── mockData.ts         # Sample data
│   └── components/
│       ├── LoginScreen.tsx
│       ├── MainLayout.tsx
│       ├── Sidebar.tsx
│       ├── TopNav.tsx
│       ├── Dashboard.tsx
│       ├── RoomList.tsx
│       ├── BookRoom.tsx
│       ├── MyBookings.tsx
│       ├── AdminPanel.tsx
│       └── stubs.tsx           # Placeholder components
├── styles/
│   └── fonts.css
└── index.css                   # Global styles with Tailwind
```

### Key Technologies

- **React 18**: UI framework
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS
- **React Router v6**: Client-side routing
- **Sonner**: Toast notifications
- **Lucide React**: Icon library

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

## 🚀 Deploying to Vercel (FREE)

### Option 1: Deploy via CLI

```bash
npm install -g vercel
vercel
```

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Connect your GitHub repo
5. Click "Deploy"

**That's it!** Vercel will automatically deploy every time you push to main.

### Option 3: Deploy via Netlify

1. Run `npm run build`
2. Drag and drop the `dist/` folder to [netlify.com](https://netlify.com)
3. Your site is live!

## 📝 Making Changes

### Add a New Page

1. Create a new component in `src/app/components/`
2. Add it to `src/app/routes.tsx`
3. Add a menu item in `src/app/components/Sidebar.tsx`

Example:

```tsx
// src/app/components/NewPage.tsx
export function NewPage() {
  return <div className="p-6">Your content here</div>;
}
```

### Modify Data

Edit `src/app/data/mockData.ts` to change mock rooms and employees.

### Update Styling

Use Tailwind CSS classes directly in your components. Global styles are in `src/index.css`.

## 🔑 Key Features to Customize

### 1. Change Colors

Edit `tailwind.config.js` to update the color scheme.

### 2. Add Database Integration

Replace mock data in `AppContext.tsx` with API calls:

```tsx
useEffect(() => {
  fetchBookings().then(setBookings);
}, []);
```

### 3. Add Authentication

Replace the demo login in `LoginScreen.tsx` with your auth service (Firebase, Auth0, etc.).

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1920px and up)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🐛 Troubleshooting

### Styles not showing?
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

### Port 5173 already in use?
```bash
npm run dev -- --port 3000
```

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📄 License

© 2026 National Aluminium Company Limited. All rights reserved.

## 🤝 Need Help?

The app is ready to deploy! Follow the Vercel or Netlify instructions above to get your site live for free.

---

**Ready to go live?** Run `npm run build` and deploy to Vercel in 2 minutes! 🚀
