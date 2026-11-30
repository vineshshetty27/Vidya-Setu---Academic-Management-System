# Vidya-Setu - Academic Management System

Vidya-Setu is a comprehensive Academic Management System designed to streamline communication and management between educational institutions, faculty, students, and administrators.

---

## 🚀 Features

- **Role-Based Access Control**:
  - **Admin**: Manage users (students, faculty), subjects, course assignments, and overall system data.
  - **Faculty**: Mark student attendance, manage marks and grades, upload assignments, and review submissions.
  - **Student**: View enrolled subjects, track attendance records, check academic marks, and view/submit assignments.
- **Attendance Management**: Real-time marking and tracking of subject-wise student attendance.
- **Marks & Grading System**: Subject-wise continuous evaluation and grade reporting.
- **Assignments**: Assignment creation, deadline tracking, and submission portal.
- **Modern Responsive UI**: Built with React and styled using Tailwind CSS for clean desktop and mobile experience.

---

## 🛠️ Tech Stack

- **Frontend**:
  - React.js (v18)
  - React Router DOM (v6)
  - Tailwind CSS
  - Axios
- **Backend**:
  - Node.js & Express.js
  - MongoDB with Mongoose
  - JSON Web Tokens (JWT) for authentication
  - Bcrypt.js for password hashing
  - Multer for file uploads

---

## 📁 Project Structure

```text
Vidya-Setu/
├── backend/
│   ├── middleware/        # Authentication & authorization middlewares
│   ├── models/            # Mongoose schemas (User, Subject, Attendance, Marks, Assignment)
│   ├── routes/            # REST API route handlers
│   ├── server.js          # Express server entry point
│   └── package.json
├── frontend/
│   ├── public/            # Public static assets & index.html
│   ├── src/
│   │   ├── api/           # Centralized Axios API services
│   │   ├── components/    # Reusable & role-specific UI components
│   │   ├── context/       # Auth context & state management
│   │   ├── pages/         # Dashboard & auth views
│   │   ├── App.js         # Root application router
│   │   └── index.js
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.x or higher)
- [MongoDB](https://www.mongodb.com/) (running locally or MongoDB Atlas connection string)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (refer to `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vidyasetu
JWT_SECRET=your_jwt_secret_key_here
```

Start the backend server:

```bash
# Development mode
npm run dev

# Or production mode
npm start
```

The backend server runs on `http://localhost:5000`.

### 2. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend application will open at `http://localhost:3000`.

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).
