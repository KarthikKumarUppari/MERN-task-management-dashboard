import { createContext, useState, useCallback, useEffect } from 'react';

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const axiosInstance = async (method, url, data = null) => {
    const token = localStorage.getItem('token');
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}${url}`, options);

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      const error = await response.json();
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  };

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await axiosInstance('GET', '/tasks');
      setTasks(data);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    try {
      const data = await axiosInstance('POST', '/tasks', taskData);
      setTasks((prev) => [data.task, ...prev]);
      return data.task;
    } catch (error) {
      throw error;
    }
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const data = await axiosInstance('PUT', `/tasks/${id}`, taskData);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? data.task : task))
      );
      return data.task;
    } catch (error) {
      throw error;
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await axiosInstance('DELETE', `/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      throw error;
    }
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
