const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc } = require('firebase/firestore');

const firebaseConfig = {
  projectId: "studio-4022559183-48a77",
  appId: "1:357943655935:web:f8394daca0ad5b460abbca",
  apiKey: "AIzaSyD_M7i0JJiPEYTrU3BDeZYwP8zpPKtlRjA",
  authDomain: "studio-4022559183-48a77.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "357943655935"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function grantAdminRole() {
  const uid = "BnxWjI4eNwdh5tuXUZcC7vBumOA2"; // The user ID from the previous setup
  const email = "admin@test.com";

  console.log('🔄 Adding admin role to user:', uid);
  console.log('Email:', email);
  console.log('');
  console.log('⚠️  NOTE: This may fail due to Firestore security rules.');
  console.log('If it fails, you need to:');
  console.log('1. Go to Firebase Console → Firestore Database');
  console.log('2. Create a collection called: roles_admin');
  console.log('3. Add a document with ID:', uid);
  console.log('4. Add these fields:');
  console.log('   - email:', email);
  console.log('   - role: "admin"');
  console.log('   - createdAt:', new Date().toISOString());
  console.log('');

  try {
    await setDoc(doc(db, 'roles_admin', uid), {
      email: email,
      createdAt: new Date().toISOString(),
      role: 'admin'
    });

    console.log('✅ Admin role granted successfully!');
    console.log('You can now login to the admin dashboard.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to grant admin role:', error.message);
    console.log('');
    console.log('📋 Manual Setup Required:');
    console.log('Go to: https://console.firebase.google.com/project/studio-4022559183-48a77/firestore');
    console.log('');
    console.log('Steps:');
    console.log('1. Click "Start collection"');
    console.log('2. Collection ID: roles_admin');
    console.log('3. Document ID:', uid);
    console.log('4. Add fields:');
    console.log('   Field: email, Type: string, Value:', email);
    console.log('   Field: role, Type: string, Value: admin');
    console.log('   Field: createdAt, Type: string, Value:', new Date().toISOString());
    console.log('5. Click Save');
    console.log('');
    console.log('After that, you can login with:');
    console.log('Email:', email);
    console.log('Password: Admin123456');
    
    process.exit(1);
  }
}

grantAdminRole();
