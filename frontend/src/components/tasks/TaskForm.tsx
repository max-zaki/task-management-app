import React, { useState } from 'react';
import { Task, TaskCreate, TaskUpdate, TaskStatus, TaskPriority, ValidationErrors } from '../../types';

interface TaskFormProps {
  initialData?: Partial<Task>;
  onSubmit: (data: TaskCreate | TaskUpdate) => Promise<void>;
  isEditing?: boolean;
}

function validate(data: TaskCreate | TaskUpdate, isEditing: boolean): ValidationErrors {
  const errors: ValidationErrors = {};
  const title = (data as TaskCreate).title ?? (data as TaskUpdate).title;

  if (!isEditing || title !== undefined) {
    if (!title || !title.trim()) {
      errors.title = 'Title is required';
    } else if (title.length > 200) {
      errors.title = 'Title must be 200 characters or less';
    }
  }

  if (data.description !== undefined && data.description !== null && data.description.length > 1000) {
    errors.description = 'Description must be 1000 characters or less';
  }

  return errors;
}

const TaskForm: React.FC<TaskFormProps> = ({ initialData = {}, onSubmit, isEditing = false }) => {
  const [title, setTitle] = useState(initialData.title ?? '');
  const [description, setDescription] = useState(initialData.description ?? '');
  const [status, setStatus] = useState<TaskStatus>(initialData.status ?? 'todo');
  const [priority, setPriority] = useState<TaskPriority>(initialData.priority ?? 'medium');
  const [dueDate, setDueDate] = useState(
    initialData.due_date ? initialData.due_date.split('T')[0] : '',
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data: TaskCreate | TaskUpdate = {
      title,
      description: description || undefined,
      status,
      priority,
      due_date: dueDate ? new Date(dueDate).toISOString() : undefined,
    };

    const validationErrors = validate(data, isEditing);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title <span className="required">*</span>
        </label>
        <input
          id="title"
          type="text"
          className={`form-input ${errors.title ? 'input-error' : ''}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          maxLength={200}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          className={`form-textarea ${errors.description ? 'input-error' : ''}`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description (optional)"
          rows={4}
          maxLength={1000}
        />
        {errors.description && <span className="error-message">{errors.description}</span>}
        <span className="char-count">{description.length}/1000</span>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status" className="form-label">
            Status
          </label>
          <select
            id="status"
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="priority" className="form-label">
            Priority
          </label>
          <select
            id="priority"
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="due_date" className="form-label">
            Due Date
          </label>
          <input
            id="due_date"
            type="date"
            className="form-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
