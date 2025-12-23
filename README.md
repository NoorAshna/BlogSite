# BlogSite

A modern full-stack blog management system with user authentication, post creation, and rich text editing.

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB** | Database |
| **Mongoose** | ODM for MongoDB |
| **JWT** | Authentication |
| **bcryptjs** | Password hashing |

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling |
| **Zustand** | State management |
| **React Quill** | Rich text editor |
| **Axios** | HTTP client |

---

## 📁 Project Architecture

```
BlogSite/
├── backend/                 # Express.js REST API
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers (auth, posts)
│   ├── middleware/          # Auth middleware
│   ├── models/              # Mongoose schemas (User, Post)
│   ├── routes/              # API route definitions
│   └── server.js            # Entry point
│
└── frontend/                # Next.js application
    ├── app/                 # App router pages
    │   ├── login/           # Login page
    │   ├── register/        # Registration page
    │   └── posts/           # Post pages (view, create, edit)
    ├── components/          # Reusable UI components
    ├── lib/                 # Utility functions
    └── store/               # Zustand state stores
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | User registration |
| POST | `/auth/login` | User login |
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get single post |
| POST | `/posts` | Create post (auth required) |
| PUT | `/posts/:id` | Update post (auth required) |
| DELETE | `/posts/:id` | Delete post (auth required) |

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas connection string)

### 1. Clone the Repository
```bash
git clone https://github.com/NoorAshna/BlogSite.git
cd BlogSite
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogsite
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 📜 Scripts

### Backend
| Script | Command | Description |
|--------|---------|-------------|
| `npm start` | `nodemon server.js` | Start with auto-reload |
| `npm run dev` | `nodemon server.js` | Development mode |

### Frontend
| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `next dev` | Development server |
| `npm run build` | `next build` | Production build |
| `npm start` | `next start` | Production server |
| `npm run lint` | `next lint` | Run ESLint |

---

