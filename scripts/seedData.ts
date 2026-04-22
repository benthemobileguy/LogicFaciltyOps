/**
 * Seed Data Script
 * Sets up initial regions, areas, and task templates in Firestore
 *
 * Run this script once after setting up Firestore to populate initial data
 *
 * Usage:
 * 1. Make sure you have Firebase Admin SDK set up
 * 2. Run: npx ts-node scripts/seedData.ts
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Firebase config - replace with your actual config from .env
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Seed data based on GMBC'26 FACILITY ROSTER from Google Sheets
const seedData = async () => {
  console.log('🌱 Starting seed data...');

  try {
    // ===== 1. Create Regions =====
    console.log('\n📦 Creating regions...');

    const region1Ref = await addDoc(collection(db, 'regions'), {
      name: 'Sound/Lighting/Recording',
      description: 'Audio-visual and recording services',
      order: 1,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Sound/Lighting/Recording');

    const region2Ref = await addDoc(collection(db, 'regions'), {
      name: 'Coordination of Auditorium',
      description: 'Auditorium setup and coordination',
      order: 2,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Coordination of Auditorium');

    const region3Ref = await addDoc(collection(db, 'regions'), {
      name: 'Facility Management',
      description: 'HVAC, generators, maintenance, security',
      order: 3,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Facility Management');

    // ===== 2. Create Areas =====
    console.log('\n📍 Creating areas...');

    // Area 1: Sound/Lighting/Recording
    const area1Ref = await addDoc(collection(db, 'areas'), {
      name: 'Sound & Recording',
      regionId: region1Ref.id,
      coordinatorIds: [], // Will be updated when users are created
      order: 1,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Sound & Recording');

    // Area 2: Auditorium Coordination
    const area2Ref = await addDoc(collection(db, 'areas'), {
      name: 'Auditorium Setup',
      regionId: region2Ref.id,
      coordinatorIds: [],
      order: 1,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Auditorium Setup');

    // Area 3: Interior Cleaning
    const area3Ref = await addDoc(collection(db, 'areas'), {
      name: 'Interior Cleaning',
      regionId: region2Ref.id,
      coordinatorIds: [],
      order: 2,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: Interior Cleaning');

    // Area 4: HVAC & Climate Control
    const area4Ref = await addDoc(collection(db, 'areas'), {
      name: 'HVAC & Climate Control',
      regionId: region3Ref.id,
      coordinatorIds: [],
      order: 1,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('✅ Created: HVAC & Climate Control');

    // ===== 3. Create Task Templates =====
    console.log('\n📋 Creating task templates...');

    // Templates for Auditorium Setup
    const auditoriumTasks = [
      {
        name: "Ensure chairs beside minister's office entrance are clean",
        description: 'Clean chairs near minister office entrance',
        areaId: area2Ref.id,
        estimatedMinutes: 10,
        order: 1,
      },
      {
        name: 'Ensure balcony glass items are cleaned',
        description: 'Clean all glass surfaces in balcony area',
        areaId: area2Ref.id,
        estimatedMinutes: 15,
        order: 2,
      },
      {
        name: 'Empty dustbins (Door 1, Door 2, Media room, Protocol stand)',
        description: 'Empty all dustbins in auditorium',
        areaId: area2Ref.id,
        estimatedMinutes: 10,
        order: 3,
      },
      {
        name: 'Arrange chairs with PTLOYS Mum chair',
        description: 'Set up chair arrangement including PTLOYS Mum chair',
        areaId: area2Ref.id,
        estimatedMinutes: 20,
        order: 4,
      },
      {
        name: 'Wipe TVs on both sides of stage',
        description: 'Clean TV screens on both sides of the stage',
        areaId: area2Ref.id,
        estimatedMinutes: 10,
        order: 5,
      },
      {
        name: 'Spray air fresheners at altar curtains & corners of auditorium',
        description: 'Apply air fresheners to designated areas',
        areaId: area2Ref.id,
        estimatedMinutes: 5,
        order: 6,
      },
    ];

    for (const task of auditoriumTasks) {
      await addDoc(collection(db, 'taskTemplates'), {
        ...task,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`✅ Created template: ${task.name}`);
    }

    // Templates for HVAC
    const hvacTasks = [
      {
        name: 'Turn on all ACs to 16/17 degrees',
        description: 'Set all AC units to 16-17 degrees Celsius',
        areaId: area4Ref.id,
        estimatedMinutes: 10,
        order: 1,
      },
      {
        name: 'Confirm AC functionality',
        description: 'Verify all AC units are working properly',
        areaId: area4Ref.id,
        estimatedMinutes: 15,
        order: 2,
      },
    ];

    for (const task of hvacTasks) {
      await addDoc(collection(db, 'taskTemplates'), {
        ...task,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`✅ Created template: ${task.name}`);
    }

    // Templates for Interior Cleaning
    const cleaningTasks = [
      {
        name: 'Wipe down sanctions used by Ushering department',
        description: 'Clean sanctions used during service',
        areaId: area3Ref.id,
        estimatedMinutes: 10,
        order: 1,
      },
      {
        name: 'Clean and arrange Mum chair & sitting area',
        description: 'Ensure Mum chair area is clean and properly arranged',
        areaId: area3Ref.id,
        estimatedMinutes: 15,
        order: 2,
      },
      {
        name: 'Clean toilets and restock supplies',
        description: 'Clean and sanitize all toilets, refill supplies',
        areaId: area3Ref.id,
        estimatedMinutes: 30,
        order: 3,
      },
    ];

    for (const task of cleaningTasks) {
      await addDoc(collection(db, 'taskTemplates'), {
        ...task,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`✅ Created template: ${task.name}`);
    }

    console.log('\n✅ Seed data completed successfully!');
    console.log('\nSummary:');
    console.log('- 3 Regions created');
    console.log('- 4 Areas created');
    console.log('- 11 Task Templates created');
    console.log('\n📝 Next steps:');
    console.log('1. Create users in Firebase Authentication');
    console.log('2. Create corresponding user documents in Firestore');
    console.log('3. Assign coordinators to areas');
    console.log('4. Create service sessions and assign tasks!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  }
};

// Run the seed script
seedData()
  .then(() => {
    console.log('\n🎉 All done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Seed failed:', error);
    process.exit(1);
  });
