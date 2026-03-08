import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/tasks/TaskForm';
import { TaskCreate } from '../types';

const CreateTaskPage: React.FC = () => {
  const { createTask, error, clearError } = useTasks();
  const navigate = useNavigate();

  const handleSubmit = async (data: TaskCreate) => {
    const task = await createTask(data);
    navigate(`/tasks/${task.id}`, { replace: true });
  };

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-link">
          ← Dashboard
        </Link>
      </div>
      <h1 className="page-title">Create New Task</h1>

      {error && (
        <div className="alert alert-error">
          {error}
          <button className="alert-close" onClick={clearError}>×</button>
        </div>
      )}

      <div className="form-card">
        <TaskForm onSubmit={handleSubmit as (data: TaskCreate | import('../types').TaskUpdate) => Promise<void>} />
      </div>
    </div>
  );
};

export default CreateTaskPage;
