import { useNavigate } from 'react-router-dom'
import TaskCard from '../components/TaskCard'

const TaskList = ({ tasks, onDelete, onToggle }) => {
  // hook for navigation
  const navigate = useNavigate()

  // filter tasks into pending and complete 
  const pendingTasks = tasks.filter(task => !task.completed)
  const completedTasks = tasks.filter(task => task.completed)

  return (
    <div className="task-list-page">
      <div className="header">
        <h1>My Tasks</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/tasks/new')}
        >
          + New Task
        </button>
      </div>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-number">{pendingTasks.length}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedTasks.length}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{tasks.length}</div>
          <div className="stat-label">Total</div>
        </div>
      </div>

      {pendingTasks.length > 0 && (
        <div className="task-section">
          <h2>Pending Tasks</h2>
          <div className="task-grid">
            {pendingTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onDelete={onDelete}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="task-section">
          <h2>Completed Tasks</h2>
          <div className="task-grid">
            {completedTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onDelete={onDelete}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No tasks yet</h3>
          <p>Create your first task to get started!</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/tasks/new')}
          >
            Create Task
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskList