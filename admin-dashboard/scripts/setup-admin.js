const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc } = require('firebase/firestore');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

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
const auth = getAuth(app);

async function createAdminUser() {
  const adminEmail = process.argv[2];
  const adminPassword = process.argv[3];

  if (!adminEmail || !adminPassword) {
    console.error('❌ Usage: node setup-admin.js <email> <password>');
    console.error('Example: node setup-admin.js admin@example.com MySecurePass123');
    process.exit(1);
  }

  try {
    console.log('🔄 Creating admin user...');
    
    // Create admin user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
    const uid = userCredential.user.uid;
    
    console.log('✅ Admin user created:', adminEmail);
    console.log('📝 User ID:', uid);

    // Add admin role to roles_admin collection
    await setDoc(doc(db, 'roles_admin', uid), {
      email: adminEmail,
      createdAt: new Date().toISOString(),
      role: 'admin'
    });

    console.log('✅ Admin role granted in roles_admin collection');
    console.log('');
    console.log('🎉 Admin setup complete!');
    console.log('You can now login to the admin dashboard with:');
    console.log('  Email:', adminEmail);
    console.log('  Password: [the password you provided]');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    
    if (error.code === 'auth/email-already-in-use') {
      console.log('');
      console.log('The email already exists. To grant admin role to existing user:');
      console.log('node setup-admin.js --grant-existing <email> <uid>');
    }
    
    process.exit(1);
  }
}

async function grantAdminToExisting() {
  const email = process.argv[3];
  const uid = process.argv[4];

  if (!email || !uid) {
    console.error('❌ Usage: node setup-admin.js --grant-existing <email> <uid>');
    process.exit(1);
  }

  try {
    console.log('🔄 Granting admin role to existing user...');
    
    await setDoc(doc(db, 'roles_admin', uid), {
      email: email,
      createdAt: new Date().toISOString(),
      role: 'admin'
    });

    console.log('✅ Admin role granted!');
    console.log('User', email, 'is now an admin.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error granting admin role:', error.message);
    process.exit(1);
  }
}

// Check if --grant-existing flag is used
if (process.argv[2] === '--grant-existing') {
  grantAdminToExisting();
} else {
  createAdminUser();
}
