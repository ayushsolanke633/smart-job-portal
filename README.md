# 💼 Smart Job Portal — Full Stack MERN Application

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)

A feature-rich, full-stack Job Portal web application built using the **MERN Stack** (MongoDB, Express, React, Node.js). It connects **Job Seekers** with **Recruiters** through a seamless platform with real-time features.

---

## 🌟 Live Demo

> Frontend: Coming Soon (Vercel)
> Backend API: Coming Soon (Render)

---

## ✨ Features

### 👤 Authentication
- JWT-based secure login & registration
- Password hashing using bcrypt
- Role-based access control (Job Seeker / Recruiter)
- Protected routes on both frontend and backend

### 💼 For Job Seekers
- Browse and search job listings
- Filter by keyword, location, job type
- Apply for jobs with cover letter
- Upload resume (PDF/DOC via Cloudinary)
- Track application status (Pending/Reviewed/Accepted/Rejected)
- Smart job recommendations based on skills
- Real-time chat with recruiters
- Email notifications for application updates

### 🏢 For Recruiters
- Post, edit, and delete job listings
- View all applicants for each job
- Accept, reject, or mark applications as reviewed
- View applicant resumes
- Real-time chat with applicants
- Email notifications sent automatically

### 🤖 Smart Features
- AI-like job recommendations based on user skills
- Real-time chat using Socket.io
- Email notifications using Nodemailer + Gmail
- Resume upload and storage via Cloudinary
- Unread message badge in navbar

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React.js | UI Framework |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| React Router v6 | Navigation |
| Axios | API Calls |
| Socket.io-client | Real-time Chat |
| React Hot Toast | Notifications |
| React Icons | Icons |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB + Mongoose | Database |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| Socket.io | Real-time Communication |
| Nodemailer | Email Service |
| Cloudinary | File Storage |
| Multer | File Upload |

---

## 📁 Project Structure
```
smart-job-portal/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   ├── applicationController.js
│   │   ├── profileController.js
│   │   ├── recommendController.js
│   │   └── chatController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── recommendRoutes.js
│   │   └── chatRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── sendEmail.js
│   │   └── emailTemplates.js
│   ├── .env.example
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── JobCard.jsx
    │   │   ├── FilterBar.jsx
    │   │   ├── Loader.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── SocketContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── JobListings.jsx
    │   │   ├── JobDetail.jsx
    │   │   ├── Profile.jsx
    │   │   ├── PostJob.jsx
    │   │   ├── Chat.jsx
    │   │   └── Dashboard/
    │   │       ├── SeekerDashboard.jsx
    │   │       └── RecruiterDashboard.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── index.html
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)
- Cloudinary account (free)
- Gmail account (for email notifications)

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/ayushsolanke633/smart-job-portal.git
cd smart-job-portal
```

---

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

Backend runs on: `http://localhost:5000`

---

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
```

Create `.env` file in frontend folder:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

Frontend runs on: `http://localhost:3000`

---

## 🔑 Environment Variables Guide

### Getting MongoDB URI
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Click Connect → Drivers
4. Copy connection string

### Getting Cloudinary Keys
1. Go to [Cloudinary](https://cloudinary.com)
2. Login → Dashboard
3. Copy Cloud Name, API Key, API Secret

### Getting Gmail App Password
1. Go to [Google Account](https://myaccount.google.com)
2. Security → 2-Step Verification → Enable
3. App Passwords → Generate
4. Copy 16-digit password

---

## 📡 API Endpoints

### Auth Routes
```
POST   /api/auth/register    → Register new user
POST   /api/auth/login       → Login user
GET    /api/auth/me          → Get logged in user
```

### Job Routes
```
GET    /api/jobs             → Get all jobs (with filters)
GET    /api/jobs/:id         → Get single job
POST   /api/jobs             → Create job (Recruiter)
PUT    /api/jobs/:id         → Update job (Recruiter)
DELETE /api/jobs/:id         → Delete job (Recruiter)
GET    /api/jobs/recruiter/myjobs → Get my jobs
```

### Application Routes
```
POST   /api/applications/:jobId        → Apply for job
GET    /api/applications/my            → My applications
DELETE /api/applications/:id           → Withdraw application
GET    /api/applications/job/:jobId    → Get applicants (Recruiter)
PUT    /api/applications/:id/status    → Update status (Recruiter)
```

### Profile Routes
```
GET    /api/profile          → Get my profile
PUT    /api/profile          → Update profile
POST   /api/profile/resume   → Upload resume
GET    /api/profile/:id      → Get public profile
```

### Chat Routes
```
POST   /api/chat/send           → Send message
GET    /api/chat/conversations  → Get all conversations
GET    /api/chat/unread         → Get unread count
GET    /api/chat/:userId        → Get conversation
```

### Recommend Routes
```
GET    /api/recommend        → Get recommended jobs
```

---

## 📧 Email Notifications

Automatic emails sent for:
- ✅ New user registration → Welcome email
- ✅ Job application submitted → Confirmation email
- ✅ Application accepted → Congratulations email
- ✅ Application rejected → Notification email
- ✅ Application reviewed → Update email

---

## 💬 Real-time Chat

- Built with **Socket.io**
- Messages delivered instantly
- Online/Offline status indicators
- Unread message count badge
- Chat history saved in MongoDB
- Recruiters can message applicants directly

---

## 🔒 Security Features

- JWT tokens with expiry
- Password hashing with bcrypt (10 salt rounds)
- Role-based route protection
- Token verification middleware
- Input validation on all routes

---

## 🤖 Smart Recommendations

Algorithm:
1. Get job seeker's skills from profile
2. Compare with all active job requirements
3. Score each job by number of matching skills
4. Return top 10 best matches
5. Fallback to latest jobs if no skills set

---

## 📸 Screenshots

> Coming Soon

---

## 🚀 Deployment

### Backend → Render.com
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Add environment variables
5. Deploy!

### Frontend → Vercel
1. Push code to GitHub
2. Import project on Vercel
3. Add `VITE_API_URL` environment variable
4. Deploy!

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
```bash
git checkout -b feature/AmazingFeature
```
3. Commit your changes
```bash
git commit -m "Add some AmazingFeature"
```
4. Push to the branch
```bash
git push origin feature/AmazingFeature
```
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👤 Author

**Ayush Solanke**

- GitHub: [@ayushsolanke633](https://github.com/ayushsolanke633)
- Email: ayushsolanke515@gmail.com

---

## 🙏 Acknowledgments

- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Database
- [Cloudinary](https://cloudinary.com) - File Storage
- [Socket.io](https://socket.io) - Real-time Communication
- [Nodemailer](https://nodemailer.com) - Email Service
- [Tailwind CSS](https://tailwindcss.com) - Styling

---

⭐ **If you found this project helpful, please give it a star!** ⭐
