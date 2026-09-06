# Smart Alumni Management Portal (AlumniConnect)

A modern, full-stack Alumni Management Portal built to connect students, alumni, faculty, and administrators. The platform facilitates networking, mentorship programs, job boards, event organization, research opportunities, and donation tracking.

---

## 🚀 Features

- **User Authentication & Role Management:** Role-based access control for Students, Alumni, Faculty, and Admins.
- **Networking & Directory:** Connect with alumni and faculty members, search by skills, company, or designation.
- **Mentorship System:** Request mentorship sessions, track active mentorships, and interact with mentors.
- **Event Management:** Browse, create, register for, and manage campus and virtual events.
- **Job & Career Board:** Post and apply for job listings, internships, and career opportunities.
- **Research & Project Proposals:** Showcase collaborative research and submit project proposals.
- **Donation & Campaign Portal:** Secure donation portal integrated with Razorpay.
- **Admin Control Panel:** Manage users, platform settings, audit logs, and content approvals.

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS & Custom CSS
- **Icons & UI:** Lucide React, Recharts

### **Backend**
- **Runtime:** Node.js + Express
- **Language:** TypeScript
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (JSON Web Tokens) & BcryptJS
- **API Documentation:** Swagger / OpenAPI UI

---

## 📁 Project Structure

```text
alumniconnect/
├── App.tsx                     # Main React application & routes
├── index.html                  # HTML entry point
├── package.json                # Frontend dependencies & scripts
├── vite.config.ts              # Vite configuration & API proxy
├── components/                 # UI components and modals
├── context/                    # AuthContext and state providers
├── pages/                      # Page views for Student, Alumni, Faculty & Admin
│
└── backend/                    # Express Backend API server
    ├── package.json            # Backend dependencies & scripts
    └── src/
        ├── index.ts            # Server entry point
        ├── config/             # Environment configurations
        ├── controllers/        # Route controllers
        ├── models/             # Mongoose schemas & models
        ├── routes/             # API endpoints
        └── seed.ts             # Database seeding script
```

---

## 🚦 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (Running locally on `mongodb://localhost:27017` or a MongoDB Atlas URI)

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed test users and sample data into MongoDB:
   ```bash
   npm run seed
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend API will run on **`http://localhost:5000`**.  
   Interactive API docs available at **`http://localhost:5000/api-docs`**.

---

### 2. Frontend Setup

1. In the project root directory, install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend application will be live at **`http://localhost:5173`**.

---

## 🔑 Test Login Credentials

After running `npm run seed`, you can log in with any of the following pre-seeded test accounts:

| Role | Email Address | Password |
| :--- | :--- | :--- |
| **Student** | `student@test.com` | `password123` |
| **Alumni** | `alumni@test.com` | `password123` |
| **Faculty** | `faculty@test.com` | `password123` |
| **Admin** | `admin@test.com` | `password123` |

---

## 📄 License

This project is licensed under the MIT License.
