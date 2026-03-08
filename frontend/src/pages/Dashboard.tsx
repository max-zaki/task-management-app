import React, { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/tasks/TaskList';
import { TaskStatus, TaskPriority } from '../types';

type SortKey = 'created_at' | 'due_date' | 'priority' | 'title';

const PRIORITY_ORDER: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 };

const Dashboard: React.FC = () => {
  const { tasks, loading, error, fetchTasks, deleteTask, clearError } = useTasks();
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<TaskPriority | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortKey>('created_at');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const filtered = tasks
    .filter((t) => filterStatus === 'all' || t.status === filterStatus)
    .filter((t) => filterPriority === 'all' || t.priority === filterPriority)
    .sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'due_date') {
        if (!a.due_date && !b.due_date) return 0;
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  const counts = {
    todo: tasks.filter((t) => t.status === 'todo').length,
    in_progress: tasks.filter((t) => t.status === 'in_progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My Tasks</h1>
        <p className="task-count">{tasks.length} task{tasks.length !== 1 ? 's' : ''} total</p>
      </div>

      <div className="stats-bar">
        <div className="stat">
          <span className="stat-value">{counts.todo}</span>
          <span className="stat-label">To Do</span>
        </div>
        <div className="stat">
          <span className="stat-value">{counts.in_progress}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat">
          <span className="stat-value">{counts.done}</span>
          <span className="stat-label">Done</span>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
          <button className="alert-close" onClick={clearError}>×</button>
        </div>
      )}

      <div className="filters">
        <div className="filter-group">
          <label className="filter-label">Status</label>
          <select
            className="form-select filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as TaskStatus | 'all')}
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Priority</label>
          <select
            className="form-select filter-select"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as TaskPriority | 'all')}
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Sort By</label>
          <select
            className="form-select filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
          >
            <option value="created_at">Newest First</option>
            <option value="due_date">Due Date</option>
            <option value="priority">Priority</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>

      {loading && tasks.length === 0 ? (
        <div className="loading-screen">
          <div className="spinner" />
          <p>Loading tasks…</p>
        </div>
      ) : (
        <TaskList tasks={filtered} onDelete={deleteTask} />
      )}
    </div>
  );
};

export default Dashboard;
