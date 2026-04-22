# Phase 1 Testing Guide: Authentication

## ✅ What We've Built

Phase 1 is complete! Here's what's ready to test:

### Features Implemented
- ✅ Modern login screen with The LOGIC Church branding
- ✅ Firebase authentication integration
- ✅ Role-based protected routes (Admin, Coordinator, Member)
- ✅ Profile screen with user information
- ✅ Reusable UI components (Button, Input, Card, LoadingSpinner)
- ✅ Auth context with React Context API
- ✅ Automatic route protection and redirection

### Modern Best Practices Used
- **Expo Router** with file-based routing and Stack.Protected
- **Firebase JS SDK 12.0+** for authentication
- **Context API** for global auth state management
- **TypeScript** for type safety
- **Custom design system** with church brand colors

## 🔧 Setup Required Before Testing

### Step 1: Enable Firebase Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **LogicFacilityOps**
3. Click **Authentication** in the left sidebar
4. Click **Get Started**
5. Click on **Email/Password** provider
6. Toggle **Enable** for the first option (Email/Password)
7. Click **Save**

### Step 2: Create Test Users in Firebase

You need to manually create test users for each role:

#### Create Admin User
1. In Firebase Console → Authentication → Users tab
2. Click **Add User**
3. Email: `admin@logicchurch.org`
4. Password: `password123` (change this later!)
5. Click **Add User**

#### Create Firestore Document for Admin
1. Go to **Firestore Database** in left sidebar
2. Click **Start Collection**
3. Collection ID: `users`
4. Document ID: **[Copy the UID from the Auth user you just created]**
5. Add the following fields:
   ```
   id: [same UID]
   email: admin@logicchurch.org
   displayName: Admin User
   role: admin
   assignedAreaIds: []
   isActive: true
   createdAt: [Click "Add field" → Type: timestamp → Now]
   updatedAt: [Click "Add field" → Type: timestamp → Now]
   ```
6. Click **Save**

#### Repeat for Coordinator and Member

**Coordinator:**
- Email: `coordinator@logicchurch.org`
- Password: `password123`
- role: `coordinator`
- displayName: `Coordinator User`

**Member:**
- Email: `member@logicchurch.org`
- Password: `password123`
- role: `member`
- displayName: `Member User`

### Step 3: Enable Firestore Database

1. In Firebase Console → Firestore Database
2. Click **Create Database**
3. Choose **Start in production mode** (we'll update rules later)
4. Select location: **eur3 (europe-west)** (closest to Nigeria)
5. Click **Enable**

## 🚀 How to Run and Test

### 1. Start the Development Server

```bash
cd /Users/apple/BNOTION/LogicFaciltyOps
npm start
```

### 2. Open in Expo Go

- Press `i` for iOS Simulator (Mac only)
- Press `a` for Android Emulator
- Scan QR code with **Expo Go** app on your phone

### 3. Test the Authentication Flow

#### Test 1: Login as Admin
1. App should start on Login screen
2. Enter: `admin@logicchurch.org` / `password123`
3. Click **Sign In**
4. ✅ Should redirect to Admin Dashboard
5. ✅ Bottom tabs should show: Admin | Profile
6. Navigate to Profile
7. ✅ Should show admin badge and role
8. Click **Sign Out**
9. ✅ Should redirect back to Login screen

#### Test 2: Login as Coordinator
1. Login with: `coordinator@logicchurch.org` / `password123`
2. ✅ Should see Coordinator Dashboard
3. ✅ Bottom tabs should show: Dashboard | Profile

#### Test 3: Login as Member
1. Login with: `member@logicchurch.org` / `password123`
2. ✅ Should see My Tasks screen
3. ✅ Bottom tabs should show: Tasks | Profile

#### Test 4: Validation
1. Try logging in with invalid email
2. ✅ Should show error: "Please enter a valid email"
3. Try logging in with wrong password
4. ✅ Should show error: "Invalid email or password"

#### Test 5: Protected Routes
1. After logging in, manually navigate back
2. ✅ Should NOT be able to access login screen
3. Close and reopen app while logged in
4. ✅ Should stay logged in and go to correct dashboard

## 🎨 What You'll See

### Login Screen
- Modern, clean design with LOGIC Church branding
- Red (#CE1F2F) primary color throughout
- Professional form with validation
- Smooth loading states

### Role-Based Dashboards
- **Admin**: Placeholder for admin features (Phase 8)
- **Coordinator**: Placeholder for coordinator features (Phase 7)
- **Member**: Placeholder for member tasks (Phase 6)

### Profile Screen
- User avatar with initial
- Name, email, role badge
- Account information
- Sign out button

## 🐛 Troubleshooting

### "User profile not found"
- Make sure you created the Firestore document in `users` collection
- Document ID must match the Auth UID exactly

### "Firebase is not initialized"
- Check `.env` file exists with correct Firebase config
- Restart the development server

### App crashes on login
- Check Firebase Console logs
- Make sure Firestore is enabled
- Verify user document structure matches exactly

### Can't install dependencies
- Run: `npm install --legacy-peer-deps`
- Or: `rm -rf node_modules && npm install`

## 📱 Next Phase

Once authentication is working, we'll move to:
- **Phase 2**: Data Model Setup (Firestore collections, security rules)
- **Phase 3**: Admin screens to manage regions, areas, and users

## ✨ Modern Features We Used

Following 2026 best practices:
- **Expo Router** for declarative routing
- **Context API** with `onAuthStateChanged` listener
- **Protected routes** that automatically redirect
- **Real-time Firestore listeners** for user data
- **Secure password handling** (never stored locally)
- **TypeScript** for type safety
- **Custom design system** for consistency

---

**Ready to test? Follow the steps above and let me know how it goes!**
