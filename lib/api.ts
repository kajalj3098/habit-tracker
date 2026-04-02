export interface User {
  id: number;
  email: string;
}

export interface Habit {
  id: number;
  name: string;
  created_at: string;
  streak: number;
  completed_today: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://your-api-url.amazonaws.com/dev';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_token', token);
}

function removeToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_token');
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.headers) {
    const h = options.headers as Record<string, string>;
    Object.assign(headers, h);
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

export const api = {
  auth: {
    signup: async (email: string, password: string): Promise<{ user: User; token: string }> => {
      const data = await request<{ user: User; token: string }>('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setToken(data.token);
      return data;
    },

    login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
      const data = await request<{ user: User; token: string }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setToken(data.token);
      return data;
    },

    logout: async (): Promise<void> => {
      await request('/api/auth/logout', { method: 'POST' });
      removeToken();
    },

    me: async (): Promise<User> => {
      const data = await request<{ user: User }>('/api/auth/me');
      return data.user;
    },
  },

  habits: {
    getAll: async (): Promise<Habit[]> => {
      const data = await request<{ habits: Habit[] }>('/api/habits');
      return data.habits;
    },

    create: async (name: string): Promise<Habit> => {
      const data = await request<{ habit: Habit }>('/api/habits', {
        method: 'POST',
        body: JSON.stringify({ name }),
      });
      return data.habit;
    },

    delete: async (id: number): Promise<void> => {
      await request(`/api/habits/${id}`, { method: 'DELETE' });
    },

    toggleCompletion: async (id: number): Promise<boolean> => {
      const data = await request<{ completed: boolean }>(`/api/habits/${id}/toggle`, {
        method: 'POST',
      });
      return data.completed;
    },
  },
};
