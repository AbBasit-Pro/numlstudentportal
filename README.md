# NUML Student Portal & Management System (MERN Stack)

**Course:** Web Engineering II (`SEWE-467-L`) — Final Term Lab Examination, Fall 2026  
**Department:** Software Engineering, NUML Rawalpindi  
**Tech Stack:** React (JavaScript) • Tailwind CSS • React Router • Lottie Animations • Node.js • Express.js • Mongoose • MongoDB Atlas

---

## Project Structure

```text
student-portal-mern/
├── backend/
│   ├── Models/
│   │   ├── Students.js      # Mongoose Student schema & model
│   │   └── Courses.js       # Mongoose Course schema & model
│   ├── server.js            # Express REST API & MongoDB Atlas connection
│   ├── seed.js              # Sample BSSE students & courses seeder
│   ├── demo-models.js       # Standalone Mongoose model verification output
│   ├── .env                 # Add your MongoDB Atlas URI here
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── assets/lottie/   # Offline-ready Lottie JSON animations
    │   ├── components/
    │   │   ├── Home.jsx
    │   │   ├── StudentProfile.jsx
    │   │   ├── Courses.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Slider.jsx
    │   │   └── LottiePlayer.jsx
    │   ├── context/ThemeContext.jsx  # Dark / White theme toggle
    │   ├── data/mockData.js          # Fallback preview data & slides
    │   ├── services/api.js           # REST API client
    │   ├── App.jsx                   # BrowserRouter, Routes, Route
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    └── package.json
```

---

## Exam Requirements Checklist

### Question 1 — React Student Portal (`frontend/`)
- Installed `react-router-dom` (v6)
- Configured `BrowserRouter` and `Routes` in `src/App.jsx`
- Built three functional components: `Home.jsx`, `StudentProfile.jsx`, and `Courses.jsx`
- Mapped routes using `Route`: `/`, `/profile`, `/courses`
- Implemented navigation links using `Link` in `Navbar.jsx`, `Footer.jsx`, and `Home.jsx`
- Added **Tailwind CSS**, **Dark / White Theme toggle**, **Lottie animations**, and **interactive sliders**

### Question 2 — MERN Backend & Mongoose Models (`backend/`)
- Created Express + Mongoose backend connecting to **MongoDB Atlas**
- Created `Models/` folder containing:
  - `Models/Students.js`:
    - `name` – String (Required)
    - `email` – String (Required, Unique)
    - `department` – String
    - `registrationNo` – String (Unique)
    - `date` – Date (Default: `Date.now`)
    - Exported via `mongoose.model('Student', studentSchema)`
  - `Models/Courses.js`:
    - `courseName` – String (Required)
    - `courseCode` – String (Required, Unique)
    - `creditHours` – Number (Required)
    - Exported via `mongoose.model('Course', courseSchema)`
- Verification script: `npm run demo` inside `backend/`

---

## How to Run

### 1. Backend Setup
```bash
cd backend
npm install
```
Open `backend/.env` and replace the placeholder `MONGO_URI` with your actual **MongoDB Atlas** connection string.

Run the model verification demo (works even before connecting Atlas):
```bash
npm run demo
```

Optional — seed sample students & courses into Atlas:
```bash
npm run seed
```

Start the Express API server:
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
- If MongoDB Atlas is connected, the Student Profile and Courses pages read/write directly to Atlas.
- If Atlas isn't configured yet, the UI automatically runs in **Demo Preview Mode** so you can still demonstrate every feature, slider, animation, and dark/white theme toggle seamlessly.
