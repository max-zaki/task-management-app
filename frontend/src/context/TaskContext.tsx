import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  ReactNode,
} from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Task, TaskCreate, TaskUpdate } from '../types';
import * as api from '../api/tasks';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  getTask: (id: number) => Task | undefined;
  createTask: (data: TaskCreate) => Promise<Task>;
  updateTask: (id: number, data: TaskUpdate) => Promise<Task>;
  deleteTask: (id: number) => Promise<void>;
  clearError: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { getAccessTokenSilently } = useAuth0();

  const getToken = useCallback(async (): Promise<string> => {
    return getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE as string,
      },
    });
  }, [getAccessTokenSilently]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const data = await api.fetchTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  const getTask = useCallback(
    (id: number): Task | undefined => tasks.find((t) => t.id === id),
    [tasks],
  );

  const createTask = useCallback(
    async (data: TaskCreate): Promise<Task> => {
      setLoading(true);
      setError(null);
      try {
        const token = await getToken();
        const task = await api.createTask(token, data);
        setTasks((prev) => [task, ...prev]);
        return task;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to create task';
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getToken],
  );

  const updateTask = useCallback(
    async (id: number, data: TaskUpdate): Promise<Task> => {
      setLoading(true);
      setError(null);
      try {
        const token = await getToken();
        const task = await api.updateTask(token, id, data);
        setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
        return task;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to update task';
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getToken],
  );

  const deleteTask = useCallback(
    async (id: number): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const token = await getToken();
        await api.deleteTask(token, id);
        setTasks((prev) => prev.filter((t) => t.id !== id));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to delete task';
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getToken],
  );

  const clearError = useCallback(() => setError(null), []);

  return (
    <TaskContext.Provider
      value={{ tasks, loading, error, fetchTasks, getTask, createTask, updateTask, deleteTask, clearError }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within a TaskProvider');
  return context;
};
