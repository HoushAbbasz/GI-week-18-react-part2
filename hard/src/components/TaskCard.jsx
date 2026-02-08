  import { useNavigate } from 'react-router-dom'

const TaskCard = ({ task, onDelete, onToggle }) => {
  const navigate = useNavigate()

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <h3 onClick={() => navigate(`/tasks/${task.id}`)} style={{ cursor: 'pointer' }}>
          {task.title}
        </h3>
      </div>
      
      {task.description && (
        <p className="task-description">
          {task.description.substring(0, 100)}
          {task.description.length > 100 ? '...' : ''}
        </p>
      )}
      
      <div className="task-card-footer">
        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
        <div className="task-actions">
          <button 
            className="btn-icon"
            onClick={() => navigate(`/tasks/${task.id}/edit`)}
            title="Edit"
          >
            Edit
          </button>
          <button 
            className="btn-icon"
            onClick={() => navigate(`/tasks/${task.id}`)}
            title="View Details"
          >
            View
          </button>
          <button 
            className="btn-icon delete"
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDelete(task.id)
              }
            }}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskCard