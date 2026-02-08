### Project Structure
```
├── easy/          # Counter App
├── medium/        # Movie Search App
└── hard/          # To-Do List App
```

---

## EASY: Counter App

A simple counter application using React hooks to demonstrate state management.


### How to Run
```bash
cd easy
npm install
npm run dev
```

The app will open at `http://localhost:5173`

---

## MEDIUM: Movie Search App

A movie search application using React Router and the TMDB API to search and view movie details.

### How to Run

**Important:** This project requires both a backend server and frontend to be running.

1. **Start the backend server:**
```bash
cd medium
npm install
node server.js
```
The server will run on `http://localhost:3000`

2. **In a new terminal, start the frontend:**
```bash
cd medium
npm run dev
```
The app will open at `http://localhost:5173`

### API Configuration
The backend uses the TMDB API. Make sure you have a valid API key configured in the server, in case the one that I provided does not work.

---

## HARD: Todo List App

A full-featured todo list application with routing, local storage persistence, and CRUD operations.

### How to Run
```bash
cd hard
npm install
npm run dev
```

The app will open at `http://localhost:5173`

### Routes
- `/` - Task list page
- `/tasks/new` - Create new task
- `/tasks/:id` - View task details
- `/tasks/:id/edit` - Edit existing task

---

## 📝 Notes
- All solutions use **functional components** (no class components)
- React hooks are used throughout for state management

---

## Getting Started

1. Clone the repository
2. Navigate to the desired project folder
3. Follow the "How to Run" instructions for that specific project
4. Start coding and learning!

