# TaskFlow - MERN Task Management Dashboard

A production-quality task management dashboard built with the MERN stack (MongoDB, Express, React, Node.js).

## 🎯 Features

- **Authentication**: Secure user registration and login with JWT tokens
- **Task CRUD**: Create, read, update, and delete tasks
- **Filtering**: Filter tasks by status, priority, and search by title
- **Status Tracking**: Pending, In Progress, Completed status badges
- **Priority Levels**: Low, Medium, High priority indicators
- **Due Dates**: Track task deadlines with date formatting
- **Responsive Design**: Mobile-first Tailwind CSS styling
- **Protected Routes**: Automatic logout on 401 responses
- **User-Scoped Data**: Users only see their own tasks

## 🛠 Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose ODM
- JWT Authentication (7-day expiry)
- bcryptjs for password hashing
- express-validator for input validation

### Frontend
- React 18 with Hooks
- Vite for fast bundling
- Tailwind CSS v3 for styling
- React Router v6 for navigation
- Context API for state management
- date-fns for date formatting

## 📁 Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── models/
│   │   ├── User.js               # User schema with password hashing
│   │   └── Task.js               # Task schema with user reference
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification
│   │   └── errorMiddleware.js    # Global error handler
│   ├── routes/
│   │   ├── userRoutes.js         # Auth endpoints
│   │   └── taskRoutes.js         # Task CRUD endpoints
│   ├── controllers/
│   │   ├── userController.js     # Auth logic
│   │   └── taskController.js     # Task logic
│   ├── server.js                 # Express app entry point
│   ├── package.json
│   └── .env                      # Environment variables
│
└── frontend/
    ├── src/
    │   ├── context/
    │   │   ├── AuthContext.jsx    # Auth state management
    │   │   └── TaskContext.jsx    # Task state management
    │   ├── api/
    │   │   └── axios.js           # Axios instance (deprecated - using fetch)
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── .env                      # Environment variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (free tier available)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a `.env` file and add your MongoDB credentials:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow
JWT_SECRET=your-strong-secret-key-here
PORT=5000
```

3. Install dependencies:
```bash
npm install
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login and get JWT token

### Tasks (All require authentication)
- `GET /api/tasks` - Get all user's tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## 🔐 Security Features

- **Password Hashing**: bcryptjs with 10 salt rounds
- **JWT Authentication**: 7-day expiring tokens
- **Input Validation**: express-validator on all endpoints
- **CORS Protection**: Configured on backend
- **Automatic Logout**: On 401 responses
- **User Isolation**: Tasks scoped to authenticated user
- **No Password in Responses**: Always excluded from API responses

## 🎨 UI Components

### Navbar
- User name display
- Logout button
- TaskFlow branding

### Sidebar
- Status filter (All, Pending, In Progress, Completed)
- Priority filter (All, Low, Medium, High)
- Search by title
- Clear filters button

### TaskCard
- Task title and description
- Status badge (color-coded)
- Priority badge (color-coded)
- Due date with relative formatting
- Edit and Delete buttons

### TaskForm Modal
- Task title (required)
- Description (optional)
- Status dropdown
- Priority dropdown
- Due date picker
- Create/Update and Cancel buttons

## 🌐 Badge Colors

### Status
- Pending: Yellow
- In Progress: Blue
- Completed: Green

### Priority
- Low: Gray
- Medium: Amber
- High: Red

## 📦 Production Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variable: `VITE_API_URL=https://your-backend-url.com/api`
4. Deploy

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set environment variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A strong random string
   - `PORT`: 5000
4. Deploy

### Database (MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas
2. Add your connection string to backend `.env`
3. Create a database user with strong password
4. Whitelist Render IP address

## 🔧 Development Commands

### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## ✅ Quality Assurance

- All async handlers use proper error handling
- No passwords exposed in API responses
- All routes require authentication where needed
- Input validation on register/login
- MongoDB connection error handling
- Responsive design tested on mobile and desktop
- Proper TypeScript-like JSDoc comments where needed

## 📝 Environment Variables Reference

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow
JWT_SECRET=your-secret-key-min-32-characters
PORT=5000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

When adding features:
1. Follow the existing code structure
2. Use functional components with hooks only
3. Maintain error handling consistency
4. Never hardcode API URLs
5. Test on mobile viewports
6. Use semantic HTML

## 📄 License

ISC

## 🎓 Learning Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT.io](https://jwt.io/)

---

Built with ❤️ as a production-grade MERN stack application.
