import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const TaskForm = ({ tasks, onSave }) => {
  // extract id from url parameters
  const { id } = useParams()
  // hook for navigation 
  const navigate = useNavigate()
  // determine if the id exists and isn't new 
  const isEdit = id && id !== 'new'
  // find existing task if in edit mode
  const existingTask = isEdit ? tasks.find(t => t.id === parseInt(id)) : null

  // form state with default values
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    completed: false
  })

  // populate form with existing task data when editing
  useEffect(() => {
    if (existingTask) {
      setFormData({
        title: existingTask.title,
        description: existingTask.description || '',
        priority: existingTask.priority,
        dueDate: existingTask.dueDate || '',
        completed: existingTask.completed
      })
    }
  }, [existingTask])

  // handle form submission 
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // validate that title is not empty
    if (!formData.title.trim()) {
      alert('Please enter a task title')
      return
    }

    // create task object with form data
    const taskData = {
      ...formData,
      id: isEdit ? parseInt(id) : Date.now(),
      createdAt: isEdit ? existingTask.createdAt : new Date().toISOString()
    }

    // call parent's save handler and navigate back to list
    onSave(taskData, isEdit)
    navigate('/')
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <div className="task-form-page">
      <div className="form-header">
        <button className="btn-back" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1>{isEdit ? 'Edit Task' : 'Create New Task'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Task Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description (optional)"
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {isEdit && (
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="completed"
                checked={formData.completed}
                onChange={handleChange}
              />
              <span>Mark as completed</span>
            </label>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm