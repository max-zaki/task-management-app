import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/tasks/TaskForm';
import { Task, TaskUpdate } from '../types';
import * as api from '../api/tasks';

const EditTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTask, updateTask, error, clearError, tasks } = useTasks();
  const { getAccessTokenSilently } = useAuth0();

  const taskId = Number(id);
  const [task, setTask] = useState<Task | undefined>(getTask(taskId));
  const [loading, setLoading] = useState(!task);
  const [fetchError, setFetchError] = useState<string | null>(null);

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
        setFetchError(err instanceof Error ? err.message : 'Task not found');
        setLoading(false);
      });
  }, [taskId, tasks]);

  const handleSubmit = async (data: TaskUpdate) => {
    await updateTask(taskId, data);
    navigate(`/tasks/${taskId}`, { replace: true });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading task…</p>
      </div>
    );
  }

  if (fetchError || !task) {
    return (
      <div className="page">
        <div className="alert alert-error">{fetchError ?? 'Task not found'}</div>
        <Link to="/" className="btn btn-outline">← Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <Link to={`/tasks/${taskId}`} className="back-link">
          ← Task Details
        </Link>
      </div>
      <h1 className="page-title">Edit Task</h1>

      {error && (
        <div className="alert alert-error">
          {error}
          <button className="alert-close" onClick={clearError}>×</button>
        </div>
      )}

      <div className="form-card">
        <TaskForm
          initialData={task}
          onSubmit={handleSubmit as (data: TaskUpdate | import('../types').TaskCreate) => Promise<void>}
          isEditing
        />
      </div>
    </div>
  );
};

export default EditTaskPage;
