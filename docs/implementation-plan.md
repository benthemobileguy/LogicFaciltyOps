# Church Facility Operations App - Implementation Plan

## Project Overview

Building a React Native (Expo) mobile app with Firebase backend to manage church facility operations. Replaces Google Sheets rosters with real-time task tracking, assignment, and progress monitoring.

### Tech Stack
- **Frontend**: Expo (React Native) with TypeScript
- **Backend**: Firebase (Firestore, Auth, Cloud Functions, FCM)
- **State Management**: Zustand
- **Navigation**: Expo Router (file-based routing)

### Church Branding (from thelogicchurch.org)

**Color Palette**:
- **Primary Brand Color**: Red `#CE1F2F` (Main CTAs, primary buttons, branding)
- **Accent Colors**:
  - Green: `#10B981` (Success states, completed tasks)
  - Amber/Gold: `#F59E0B` (Warnings, pending tasks)
  - Purple: `#8B5CF6` (Secondary actions, coordinator features)
- **Base Colors**:
  - Dark: Backgrounds and primary text
  - White: Clean backgrounds, logo
- **Typography**: Sans-serif system (System UI, Segoe UI, Roboto, Helvetica)
- **Design Style**: Modern, minimalist, clean with generous white space

**App Theme Application**:
- **Primary buttons & CTAs**: Red `#CE1F2F` (church brand color)
- **Completed tasks**: Green `#10B981` ✅
- **Pending tasks**: Amber `#F59E0B` ⏳
- **Issues/Alerts**: Red `#CE1F2F` ⚠️
- **Coordinator dashboard**: Purple `#8B5CF6` accents
- **Member screens**: Clean, minimal with red primary actions and green success states

### User Roles
1. **Admin/Department Head** - Full system oversight, manage users/regions/areas
2. **Coordinators** - Manage specific areas, assign tasks, monitor progress
3. **Team Members** - View assigned tasks, mark completion status

### MVP Features (All included in first release)
1. Task Assignment & Viewing
2. Task Completion Tracking (Done/Pending/Issue)
3. Service Session Management (Sunday, Midweek, Special Events)
4. Live Progress Dashboard with readiness indicators

---

## App Architecture

### Folder Structure
```
LogicFaciltyOps/
├── docs/                         # Project documentation
│   └── implementation-plan.md    # This plan (moved from .claude/plans)
├── app/                          # Expo Router screens
│   ├── (auth)/                   # Login screen
│   ├── (tabs)/                   # Main app (role-based)
│   │   ├── (member)/             # Member: My Tasks
│   │   ├── (coordinator)/        # Coordinator: Dashboard, Assign Tasks
│   │   ├── (admin)/              # Admin: Full management
│   │   └── profile.tsx           # Common profile
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── common/               # Button, Card, Input, etc.
│   │   ├── tasks/                # Task-related components
│   │   ├── dashboard/            # Progress cards, indicators
│   │   └── assignments/          # Assignment forms
│   ├── services/
│   │   ├── firebase/             # Firebase config & services
│   │   ├── api/                  # CRUD operations (users, tasks, etc.)
│   │   └── hooks/                # Custom React hooks
│   ├── store/                    # Zustand state management
│   ├── types/                    # TypeScript type definitions
│   ├── utils/                    # Helper functions
│   └── theme/                    # Design system (church branding)
│       ├── colors.ts             # Church colors: Purple, Green, Amber, Red
│       ├── typography.ts         # Sans-serif system
│       ├── spacing.ts
│       └── index.ts
├── firebase/
│   ├── firestore.rules           # Security rules
│   ├── firestore.indexes.json    # Composite indexes
│   └── functions/                # Cloud Functions (notifications)
└── assets/                       # Images, icons, fonts
```

---

## Firebase Data Model

### Collections

**users/{userId}**
```typescript
{
  id: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  role: 'admin' | 'coordinator' | 'member';
  assignedAreaIds: string[];      // For coordinators
  fcmToken?: string;              // Push notifications
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

**regions/{regionId}**
```typescript
{
  id: string;
  name: string;                   // "Sound/Lighting/Recording"
  description?: string;
  order: number;
  isActive: boolean;
}
```

**areas/{areaId}**
```typescript
{
  id: string;
  name: string;                   // "Coordination of Auditorium"
  regionId: string;
  coordinatorIds: string[];
  order: number;
  isActive: boolean;
}
```

**taskTemplates/{taskTemplateId}**
```typescript
{
  id: string;
  name: string;                   // "Clean chairs", "Turn on ACs"
  description?: string;
  areaId: string;
  estimatedMinutes?: number;
  order: number;
  isActive: boolean;
}
```

**serviceSessions/{sessionId}**
```typescript
{
  id: string;
  name: string;                   // "Sunday Service - April 21, 2026"
  type: 'sunday' | 'midweek' | 'special';
  date: Timestamp;
  startTime: Timestamp;
  status: 'upcoming' | 'in_progress' | 'completed' | 'cancelled';
  createdBy: string;
}
```

**tasks/{taskId}**
```typescript
{
  id: string;
  sessionId: string;
  templateId: string;
  name: string;
  description?: string;
  areaId: string;
  assignedTo: string[];           // Array of userIds
  status: 'pending' | 'in_progress' | 'completed' | 'issue';
  completedBy?: string;
  completedAt?: Timestamp;
  issueNote?: string;
}
```

### Security Rules Strategy
- **Role-based access**: Admins have full access, coordinators manage their areas, members update their own tasks
- **Read access**: All authenticated users can read
- **Write access**: Restricted by role and ownership
- **Firestore security rules** enforce permissions at database level

### Real-time Listeners
- **Member**: Tasks where `assignedTo` contains userId
- **Coordinator**: Tasks in their assigned areas
- **Admin**: All tasks for active session
- **Strategy**: Subscribe only to visible screen data, cleanup on unmount

---

## Screen Definitions

### Member Screens

**My Tasks** (`/app/(tabs)/(member)/index.tsx`)
- Session selector dropdown
- List of assigned tasks
- Large action buttons: ✅ Mark Done | ⚠️ Report Issue | ⏳ Mark Pending
- Real-time updates
- Pull-to-refresh
- Empty state

### Coordinator Screens

**Dashboard** (`/app/(tabs)/(coordinator)/index.tsx`)
- Session selector
- Overall readiness percentage
- Progress cards per area:
  - Progress bar (% complete)
  - Readiness indicator: 🔴 <50% | 🟡 50-89% | 🟢 90-100%
  - Task counts (X completed / Y total)
- Quick action: "Assign Tasks" button
- Real-time updates

**Assign Tasks** (`/app/(tabs)/(coordinator)/assign-tasks.tsx`)
- Session selector
- Area selector (filtered to coordinator's areas)
- Task template picker
- Member multi-select
- Assign button
- View existing assignments

**Area Details** (`/app/(tabs)/(coordinator)/area-details.tsx`)
- Detailed task list for selected area
- Filter by status
- Task reassignment capability

### Admin Screens

**Admin Dashboard** (`/app/(tabs)/(admin)/index.tsx`)
- Active session info
- Overall progress across all areas
- Progress by region (collapsible)
- Quick stats: total tasks, completed, pending, issues
- Quick actions: Create session, manage users

**Service Sessions** (`/app/(tabs)/(admin)/service-sessions.tsx`)
- List upcoming/past sessions
- Create session form:
  - Name, type (Sunday/Midweek/Special), date, time
  - "Auto-generate tasks from templates" toggle
- Edit/cancel session
- Set active session

**Manage Users** (`/app/(tabs)/(admin)/manage-users.tsx`)
- List all users
- Add user: email, name, phone, role
- Assign areas to coordinators
- Activate/deactivate users
- Search/filter by role

**Manage Regions** (`/app/(tabs)/(admin)/manage-regions.tsx`)
- List regions
- Add/edit/delete region
- Reorder regions

**Manage Areas** (`/app/(tabs)/(admin)/manage-areas.tsx`)
- List areas grouped by region
- Add/edit/delete area
- Assign coordinators
- Manage task templates:
  - Add/edit/delete templates
  - Reorder templates

### Common Screens

**Profile** (`/app/(tabs)/profile.tsx`)
- Display name, email, role
- Notification settings toggle
- Logout button

---

## Implementation Phases

### Phase 0: Project Setup (1-2 days)
- Initialize Expo app with TypeScript
- Install dependencies (Firebase, Zustand, Expo Router, notifications)
- Create Firebase project (Firestore, Auth, Functions, FCM)
- Configure environment variables
- Set up folder structure (including `docs/` folder)
- Move this plan to `docs/implementation-plan.md`
- Set up theme system with church brand colors
- Configure fonts (sans-serif system matching church website)

**Deliverables**: Running Expo app, Firebase connected, folder structure in place, branding configured

---

### Phase 1: Authentication & User Management (2-3 days)
- Create type definitions (`/src/types/user.ts`)
- Build auth service (`/src/services/firebase/auth.ts`)
- Create auth store (Zustand)
- Build auth hooks (`useAuth`, `useRole`)
- Create Login screen
- Set up protected routing (role-based navigation)
- Create Profile screen
- Manually create initial admin user in Firebase Console

**Deliverables**: Working login/logout, role-based navigation, auth persistence

**Testing**: Login with admin/coordinator/member, verify role-based access

---

### Phase 2: Data Model Setup (1-2 days)
- Create all TypeScript types (region, area, task, serviceSession, etc.)
- Set up Firestore security rules
- Set up Firestore indexes
- Create Firestore helper utilities
- Seed initial data (regions, areas, users, task templates)

**Deliverables**: Complete type system, security rules deployed, seed data

**Testing**: Verify security rules, test reading sample data

---

### Phase 3: Admin - Master Data Management (3-4 days)
- Create API services (regions, areas, users)
- Build Manage Regions screen
- Build Manage Areas screen (with task templates)
- Build Manage Users screen
- Create reusable components (Button, Input, Card, Modal)

**Deliverables**: Admin can manage regions, areas, task templates, users

**Testing**: Create/edit/delete items, verify security rules

---

### Phase 4: Service Session Management (2-3 days)
- Create API service (`serviceSessions.ts`)
- Create session store (Zustand)
- Build Service Sessions screen (create, list, edit)
- Implement auto-generate tasks from templates
- Create SessionSelector component

**Deliverables**: Create sessions, auto-generate tasks, session switching

**Testing**: Create Sunday service, verify tasks auto-created

---

### Phase 5: Task Assignment (2-3 days)
- Create API service (`tasks.ts`)
- Build Assign Tasks screen
- Create assignment components (TaskAssignmentForm, MemberPicker)
- Implement validation

**Deliverables**: Coordinators can assign tasks, real-time updates

**Testing**: Assign tasks as coordinator, verify tasks appear for members

---

### Phase 6: Member Task View & Completion (2-3 days)
- Create custom hook (`useMyTasks.ts`)
- Build My Tasks screen
- Create task components (TaskCard, TaskListItem, TaskStatusBadge)
- Implement task status updates (Done/Pending/Issue)
- Add optimistic UI updates

**Deliverables**: Members see tasks, can mark completion, real-time updates

**Testing**: Assign tasks, mark complete, verify real-time across devices

---

### Phase 7: Coordinator Dashboard (3-4 days)
- Create custom hook (`useAreaProgress.ts`)
- Create progress calculator utility
- Build Coordinator Dashboard
- Create dashboard components (ProgressCard, AreaProgressBar, ReadinessIndicator)
- Build Area Details screen
- Implement auto-refresh

**Deliverables**: Live progress dashboard, drill-down to areas, readiness indicators

**Testing**: Mark task complete as member, verify coordinator dashboard updates instantly

---

### Phase 8: Admin Dashboard (2 days)
- Build Admin Dashboard
- Create components (RegionProgressCard, StatsCard)
- Implement aggregation logic

**Deliverables**: Admin system overview, real-time updates

**Testing**: Verify aggregated statistics, real-time updates

---

### Phase 9: Push Notifications (2-3 days)
- Set up FCM
- Create notification service
- Create Cloud Functions (notification triggers)
- Implement notification triggers (task assignment, completion, issues)
- Add notification preferences

**Deliverables**: Push notifications on key events, opt in/out

**Testing**: Assign task → member receives notification

---

### Phase 10: Polish & Testing (2-3 days)
- Error handling & loading states
- Offline support (Firestore persistence)
- UI/UX polish (theming, accessibility, animations)
- Performance optimization
- Testing (unit tests, integration tests, manual testing)
- Documentation

**Deliverables**: Production-ready app, comprehensive testing

---

### Phase 11: Deployment (1 day)
- Configure app.json (version, icons, splash screen)
- Build production bundles (`eas build`)
- Deploy Cloud Functions
- Set up monitoring (Crashlytics, Analytics)

**Deliverables**: App published, monitoring in place

---

## Critical Files

1. **`/src/services/firebase/config.ts`** - Firebase initialization
2. **`/src/types/index.ts`** - Centralized TypeScript types
3. **`/src/services/hooks/useAuth.ts`** - Auth hook (user state, role-based access)
4. **`/src/utils/progressCalculator.ts`** - Task completion metrics
5. **`/firebase/firestore.rules`** - Security rules (role-based permissions)

---

## Key Design Principles

1. **Member UX must be dead simple**: Just show tasks, big buttons, no complexity
2. **Coordinator dashboard is control tower**: Live visibility, minimal clicks
3. **Real-time is critical**: Instant updates using Firestore listeners
4. **Don't overbuild**: Focus on core workflow, add features later
5. **Offline-first**: Enable Firestore persistence for spotty wifi
6. **Role-based security**: Enforce at database level, not just UI

---

## Verification & Testing

### End-to-End Test Scenario

1. **Admin Setup**:
   - Login as admin
   - Create region: "Sound/Lighting/Recording"
   - Create area: "Coordination of Auditorium" under region
   - Create task templates: "Clean chairs", "Turn on ACs to 16/17 degrees", "Wipe TVs"
   - Create users: Coordinator (Ruth), Members (Ebeneluwa, Stephanie)
   - Assign Ruth as coordinator to "Coordination of Auditorium"
   - Create service session: "Sunday Service - April 21, 2026"
   - Verify tasks auto-generated from templates

2. **Coordinator Workflow**:
   - Login as Ruth (coordinator)
   - Select active session
   - Navigate to Assign Tasks
   - Select "Coordination of Auditorium" area
   - Assign "Clean chairs" to Ebeneluwa
   - Assign "Turn on ACs" to Stephanie
   - View dashboard: Progress shows 0% (no tasks completed)

3. **Member Workflow**:
   - Login as Ebeneluwa (member)
   - See "Clean chairs" task in My Tasks
   - Tap "Mark as Done" button
   - Task status updates to completed

4. **Real-time Verification**:
   - On coordinator device (Ruth): Dashboard auto-updates to 50% complete
   - Readiness indicator changes from 🔴 to 🟡

5. **Notification Test**:
   - Coordinator assigns new task
   - Member receives push notification
   - Member marks task as "Issue" with note "Chairs broken"
   - Coordinator receives notification about issue

### Success Criteria
- All tasks assigned successfully
- Real-time updates work across devices (no refresh needed)
- Progress calculations accurate
- Role-based screens display correctly
- Push notifications deliver reliably
- Offline mode works (mark tasks offline, sync when online)

---

## Next Steps After Approval

1. Initialize Expo project
2. Set up Firebase project and download config files
3. Start Phase 1: Authentication
4. Create admin user and seed initial data
5. Progress through phases sequentially

**Estimated Total Development Time**: 20-30 days (depending on daily hours)

---

## Future Enhancements (Post-MVP)

- Analytics & historical reports
- Task comments/notes
- Time tracking (start/end times)
- Photo attachments for task completion
- Recurring session templates
- Web dashboard for big-screen display
