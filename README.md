# Path Pilot — AI Career Navigator

Path Pilot is a premium, futuristic AI-powered full-stack career development assistant designed for **GDG PES College of Engineering Mandya "Build Your Own Chatbot" Hackathon 2026**.

The app is built as a complete AI SaaS product to help students, freshers, developers, and career switchers discover career pathways, analyze resumes, generate customized learning roadmaps with full-resource ecosystems, identify skills gaps, and converse with an AI career mentor.

---

## 🚀 Key Features

1. **Resume Analysis Flow:** Parses uploaded PDF/TXT resumes, extracts key skills, projects, strengths, weaknesses, and interests, and suggests matching career domains with salary ranges, difficulty, and preparation times.
2. **Fresher / Beginner Mode:** Enables users without resumes to enter interest areas, study commitment times, and learning styles to receive custom tailored roadmaps.
3. **Personalized Learning Roadmaps:** Generates interactive multi-phase timelines containing complete resource recommendations (learning platforms, docs, practice websites, playlists, project concepts, and milestones).
4. **AI Career Mentor Chatbot:** Provides intelligent career advice, practice interview questions, resume critiques, and study guides with persistent chat history.
5. **Skill Gap Analyzer:** Compares user's current capabilities with the requirements of their target domain, plotting action items.
6. **Project Hub:** Classifies, explains, and details beginner, intermediate, and advanced projects custom-tailored to the user.

---

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router) with TypeScript
- **Styling:** Tailwind CSS + custom glassmorphic neon design token classes
- **Animations:** Framer Motion for premium, smooth micro-interactions
- **State Management:** Zustand for persistent global application state
- **Icons:** Lucide React

### Backend
- **Server:** Node.js + Express.js + TypeScript
- **Database:** MongoDB Atlas (Mongoose ODM) for authentication, resumes, chat histories, roadmaps, and analytics persistence
- **Authentication:** JWT (JSON Web Tokens) with email/password and Google Sign-in simulation
- **File Parsing:** Multer with `pdf-parse` for text extraction
- **AI Core:** Google Gemini AI SDK (`gemini-1.5-flash` model)

---

## 📂 Project Structure

```
pathpilot/
├── frontend/                     ← Next.js Frontend
└── backend/                      ← Express + Node Backend
```

---

## ⚙️ Quick Start

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Docker (optional, for local MongoDB)

### Setup Configurations

1. **Clone the repository and install dependencies:**
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

2. **Configure environment variables:**
   - Create `backend/.env`:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/pathpilot
     JWT_SECRET=your_jwt_secret_here
     GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_API_KEY
     ```
   - Create `frontend/.env`:
     ```env
     NEXT_PUBLIC_API_URL=http://localhost:5000
     ```

3. **Start MongoDB (if running locally):**
   ```bash
   docker-compose up -d
   ```

4. **Run the services:**
   - In `backend/`: `npm run dev`
   - In `frontend/`: `npm run dev`

---

Developed for **GDG PESCE Hackathon 2026** 🚀
