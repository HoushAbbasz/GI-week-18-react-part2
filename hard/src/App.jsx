import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TaskList from './pages/TaskList'
import TaskDetail from './pages/TaskDetail'
import TaskForm from './pages/TaskForm'
import './App.css'

function App() {
  // initialize tasks state from localStorage or use default tasks
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : [
      {
        id: 1,
        title: 'Initial Task',
        description: 'My very first task',
        priority: 'high',
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: ''
      }
    ]
  })

  // sync tasks to localStorage whenever tasks state changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // handle saving a new task or updating an existing task
  const handleSave = (taskData, isEdit) => {
    if (isEdit) {
      setTasks(tasks.map(task => task.id === taskData.id ? taskData : task))
    } else {
      setTasks([...tasks, taskData])
    }
  }

  // delete a task by filtering out the task with matching id
  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // toggle task completion status by id
  const handleToggle = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              <TaskList 
                tasks={tasks} 
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            } 
          />
          <Route 
            path="/tasks/new" 
            element={
              <TaskForm 
                tasks={tasks} 
                onSave={handleSave}
              />
            } 
          />
          <Route 
            path="/tasks/:id" 
            element={
              <TaskDetail 
                tasks={tasks} 
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            } 
          />
          <Route 
            path="/tasks/:id/edit" 
            element={
              <TaskForm 
                tasks={tasks} 
                onSave={handleSave}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App