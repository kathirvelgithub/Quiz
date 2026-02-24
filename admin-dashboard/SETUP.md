# Admin Dashboard Setup Guide

## 🔐 Setting Up Admin Access

The admin dashboard requires authentication and admin permissions. Follow these steps:

### Step 1: Create an Admin Account

Run this command from the `admin-dashboard` directory:

```bash
node scripts/setup-admin.js admin@example.com YourSecurePassword123
```

Replace with your desired admin email and password.

### Step 2: Grant Admin Role to Existing User

If you already have a user account and want to grant admin access:

```bash
node scripts/setup-admin.js --grant-existing your@email.com USER_UID
```

You can find the USER_UID in Firebase Console under Authentication.

### Step 3: Login to Admin Dashboard

1. Start the admin dashboard:
```bash
npm run dev
```

2. Visit http://localhost:3001

3. Login with your admin credentials

4. You should now see all participants from the database!

## 🔧 Troubleshooting

### "Missing or insufficient permissions" error

This means:
- You're not logged in, OR
- Your account doesn't have admin role in the `roles_admin` collection

**Solution:** Run the setup script to create admin role.

### "Email already in use" error

The email already exists in Firebase Auth.

**Solution:** Use the `--grant-existing` flag to add admin role to existing account.

### Still not working?

1. Check Firebase Console → Authentication → Users (make sure user exists)
2. Check Firestore → roles_admin collection (should have a document with your UID)
3. Make sure you're using the correct email/password
4. Check browser console for detailed errors

## 🗄️ Database Structure

The admin dashboard reads from:
- **Collection:** `participants`
- **Required fields:** name, email, college, department, phone

Admin permissions are stored in:
- **Collection:** `roles_admin`
- **Document ID:** User's UID
- **Fields:** email, role, createdAt

## 🛡️ Security Rules

Current Firestore rules require:
- Authentication (signed in user)
- Admin role (document exists in roles_admin/{uid})

Only authenticated admins can:
- List all participants
- Read participant details
- View submissions and results
