# LogicFacility Ops

**The LOGIC Church Facility Operations Management App**

A React Native mobile application built with Expo to manage church facility operations, replacing Google Sheets rosters with real-time task tracking, assignment, and progress monitoring.

## 🎨 Features

- **Task Assignment & Viewing** - Coordinators assign tasks, members see their assigned tasks
- **Real-time Task Tracking** - Mark tasks as Done ✅ / Pending ⏳ / Issue ⚠️
- **Service Session Management** - Create and manage Sunday, Midweek, and Special service sessions
- **Live Progress Dashboard** - Real-time readiness indicators with color-coded progress (🔴 <50% | 🟡 50-89% | 🟢 90-100%)
- **Role-based Access** - Admin, Coordinator, and Member roles with appropriate permissions
- **Push Notifications** - Stay updated on task assignments and completions

## 🏗️ Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Firebase (Firestore, Authentication, Cloud Functions, Cloud Messaging)
- **State Management**: Zustand
- **Navigation**: Expo Router (file-based routing)
- **Language**: TypeScript

## 🎨 Design System

Based on The LOGIC Church brand colors:
- **Primary**: Red `#CE1F2F` (Main CTAs, branding)
- **Success**: Green `#10B981` (Completed tasks)
- **Warning**: Amber `#F59E0B` (Pending tasks)
- **Secondary**: Purple `#8B5CF6` (Coordinator features)

## 📁 Project Structure

```
LogicFaciltyOps/
├── docs/                         # Project documentation
│   └── implementation-plan.md    # Complete implementation plan
├── app/                          # Expo Router screens (file-based routing)
│   ├── (auth)/                   # Authentication screens
│   └── (tabs)/                   # Main app screens (role-based)
│       ├── (member)/             # Member role screens
│       ├── (coordinator)/        # Coordinator role screens
│       └── (admin)/              # Admin role screens
├── src/
│   ├── components/               # Reusable UI components
│   ├── services/                 # Firebase & API services
│   ├── store/                    # Zustand state management
│   ├── types/                    # TypeScript type definitions
│   ├── utils/                    # Helper functions
│   └── theme/                    # Design system (colors, typography, spacing)
├── firebase/                     # Firebase configuration
│   ├── firestore.rules          # Security rules
│   ├── firestore.indexes.json   # Composite indexes
│   └── functions/               # Cloud Functions
└── assets/                       # Images, icons, fonts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac only) or Android Emulator
- Expo Go app on your phone (for testing)

### Installation

1. **Clone the repository**
   ```bash
   cd LogicFaciltyOps
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Add your Firebase credentials (already configured)

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## 🔥 Firebase Setup

Firebase services enabled:
- **Authentication** - Email/Password provider
- **Firestore Database** - Real-time NoSQL database
- **Cloud Functions** - Server-side logic for notifications
- **Cloud Messaging (FCM)** - Push notifications

## 📖 Documentation

Full implementation plan available in [`docs/implementation-plan.md`](./docs/implementation-plan.md)

## 👥 User Roles

1. **Admin** - Full system oversight, manage users/regions/areas
2. **Coordinator** - Manage specific areas, assign tasks, monitor progress
3. **Member** - View assigned tasks, mark completion status

## 🏃‍♂️ Development Phases

- [x] **Phase 0**: Project Setup ✅
- [x] **Phase 1**: Authentication & User Management ✅
- [ ] **Phase 2**: Data Model Setup
- [ ] **Phase 3**: Admin - Master Data Management
- [ ] **Phase 4**: Service Session Management
- [ ] **Phase 5**: Task Assignment
- [ ] **Phase 6**: Member Task View & Completion
- [ ] **Phase 7**: Coordinator Dashboard
- [ ] **Phase 8**: Admin Dashboard
- [ ] **Phase 9**: Push Notifications
- [ ] **Phase 10**: Polish & Testing
- [ ] **Phase 11**: Deployment

## 📝 License

© 2026 The LOGIC Church. All rights reserved.

## 🙏 Built with Claude Code

This app was built to serve The LOGIC Church facility operations team.
