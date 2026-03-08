import { Task, TaskCreate, TaskUpdate } from '../types';

const API_BASE = '/api/tasks';

function authHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: `HTTP ${res.status}` }));
    throw new Error((body as { detail?: string }).detail ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchTasks(token: string): Promise<Task[]> {
  const res = await fetch(`${API_BASE}/`, { headers: authHeaders(token) });
  return handleResponse<Task[]>(res);
}

export async function fetchTask(token: string, id: number): Promise<Task> {
  const res = await fetch(`${API_BASE}/${id}`, { headers: authHeaders(token) });
  return handleResponse<Task>(res);
}

export async function createTask(token: string, data: TaskCreate): Promise<Task> {
  const res = await fetch(`${API_BASE}/`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse<Task>(res);
}

export async function updateTask(token: string, id: number, data: TaskUpdate): Promise<Task> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse<Task>(res);
}

export async function deleteTask(token: string, id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: 'Delete failed' }));
    throw new Error((body as { detail?: string }).detail ?? 'Delete failed');
  }
}
