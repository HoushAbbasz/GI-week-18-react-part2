import { useParams, useNavigate } from 'react-router-dom'

const TaskDetail = ({ tasks, onDelete, onToggle }) => {
  // extract task id from url parameters
  const { id } = useParams()
  // hook for navigation
  const navigate = useNavigate()
  // find task matching the id from the URL
  const task = tasks.find(t => t.id === parseInt(id))

  if (!task) {
    return (
      <div className="task-detail-page">
        <div className="not-found">
          <h2>Task not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to Tasks
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="task-detail-page">
      <div className="detail-header">
        <button className="btn-back" onClick={() => navigate('/')}>
          ← Back
        </button>
        <div className="detail-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => navigate(`/tasks/${task.id}/edit`)}
          >
            Edit Task
          </button>
          <button 
            className="btn btn-danger"
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDelete(task.id)
                navigate('/')
              }
            }}
          >
            Delete Task
          </button>
        </div>
      </div>

      <div className="task-detail-content">
        <div className="detail-title-row">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="task-checkbox-large"
          />
          <h1 className={task.completed ? 'completed-text' : ''}>{task.title}</h1>
        </div>

        <div className="detail-meta">
          <div className="meta-item">
            <span className="meta-label">Priority:</span>
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority}
            </span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Status:</span>
            <span className={`status-badge ${task.completed ? 'completed' : 'pending'}`}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Created:</span>
            <span>{new Date(task.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {task.description && (
          <div className="detail-section">
            <h3>Description</h3>
            <p className="description-text">{task.description}</p>
          </div>
        )}

        {task.dueDate && (
          <div className="detail-section">
            <h3>Due Date</h3>
            <p>{new Date(task.dueDate).toLocaleDateString()}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskDetail