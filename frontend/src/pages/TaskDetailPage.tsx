import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useTasks } from '../context/TaskContext';
import { Task } from '../types';
import * as api from '../api/tasks';

const STATUS_LABELS: Record<string, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

const TaskDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTask, deleteTask, tasks } = useTasks();
  const { getAccessTokenSilently } = useAuth0();

  const taskId = Number(id);
  const [task, setTask] = useState<Task | undefined>(getTask(taskId));
  const [loading, setLoading] = useState(!task);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fromContext = getTask(taskId);
    if (fromContext) {
      setTask(fromContext);
      setLoading(false);
      return;
    }
    setLoading(true);
    getAccessTokenSilently({
      authorizationParams: { audience: import.meta.env.VITE_AUTH0_AUDIENCE as string },
    })
      .then((token) => api.fetchTask(token, taskId))
      .then((t) => {
        setTask(t);
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Task not found');
        setLoading(false);
      });
  }, [taskId, tasks]); // re-run when context tasks update

  const handleDelete = async () => {
    if (!task) return;
    if (window.confirm(`Delete "${task.title}"?`)) {
      try {
        await deleteTask(task.id);
        navigate('/', { replace: true });
      } catch {
        // error shown via context
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading task…</p>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="page">
        <div className="alert alert-error">{error ?? 'Task not found'}</div>
        <Link to="/" className="btn btn-outline">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-link">
          ← Dashboard
        </Link>
        <div className="page-actions">
          <button className="btn btn-outline" onClick={() => navigate(`/tasks/${task.id}/edit`)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      <div className="task-detail-card">
        <div className="task-detail-header">
          <h1 className="task-detail-title">{task.title}</h1>
          <div className="task-badges">
            <span className={`badge status-${task.status}`}>{STATUS_LABELS[task.status]}</span>
            <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          </div>
        </div>

        {task.description && (
          <div className="task-detail-section">
            <h3>Description</h3>
            <p className="task-detail-description">{task.description}</p>
          </div>
        )}

        <div className="task-detail-meta">
          <div className="meta-item">
            <span className="meta-label">Due Date</span>
            <span className="meta-value">
              {task.due_date ? new Date(task.due_date).toLocaleDateString() : '—'}
            </span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Created</span>
            <span className="meta-value">{new Date(task.created_at).toLocaleString()}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Last Updated</span>
            <span className="meta-value">{new Date(task.updated_at).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailPage;
