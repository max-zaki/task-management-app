import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
}

const STATUS_LABELS: Record<string, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  };

  const formattedDueDate = task.due_date
    ? new Date(task.due_date).toLocaleDateString()
    : null;

  const isOverdue =
    task.due_date && task.status !== 'done' && new Date(task.due_date) < new Date();

  return (
    <div className={`task-card priority-border-${task.priority}`}>
      <div className="task-card-header">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <div className="task-badges">
          <span className={`badge status-${task.status}`}>{STATUS_LABELS[task.status]}</span>
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description.slice(0, 120)}{task.description.length > 120 ? '…' : ''}</p>
      )}

      <div className="task-card-footer">
        {formattedDueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            {isOverdue ? 'Overdue: ' : 'Due: '}{formattedDueDate}
          </span>
        )}
        <div className="task-actions">
          <button
            className="btn btn-sm btn-outline"
            onClick={() => navigate(`/tasks/${task.id}/edit`)}
          >
            Edit
          </button>
          <button className="btn btn-sm btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
