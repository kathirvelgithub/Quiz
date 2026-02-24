# Debug Master - Admin Dashboard

A separate frontend dashboard for administrators to view and manage student data from the Debug Master Hackathon.

## 🚀 Features

- **Real-time Data Fetching** from Firestore
- **Student List View** with complete participant details
- **Search & Filter** by name, email, college, or department
- **Export to CSV** functionality
- **Live Statistics** showing total participants, colleges, and departments
- **Responsive Design** works on all devices

## 📦 Installation

1. Navigate to the admin-dashboard directory:
```bash
cd admin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The admin dashboard will be available at **http://localhost:3001**

## 🔥 Firebase Connection

This dashboard connects to the same Firebase Firestore database as the main hackathon website. It reads from the `participants` collection.

**Firebase Config:**
- Project: studio-4022559183-48a77
- Collection: `participants`

## 🎯 Data Structure

The dashboard fetches participant data with the following structure:

```typescript
{
  id: string;
  name: string;
  email: string;
  college: string;
  department: string;
  phone: string;
}
```

## 🛠️ Build for Production

```bash
npm run build
npm start
```

## 📊 Dashboard Sections

1. **Statistics Cards**
   - Total Participants
   - Unique Colleges
   - Number of Departments

2. **Search & Filter Bar**
   - Text search across name, email, college
   - Department filter dropdown
   - CSV export button

3. **Participants Table**
   - Displays all participant information
   - Sortable and filterable
   - Responsive design

## 🔐 Security Note

In production, you should:
1. Add authentication to this admin dashboard
2. Set up proper Firestore security rules
3. Use environment variables for Firebase config
4. Restrict access to authorized admins only

## 📝 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Firebase/Firestore** - Database
- **Lucide React** - Icons

## 🌐 Different Port

This admin dashboard runs on **port 3001** to avoid conflicts with the main hackathon website (port 9002).
