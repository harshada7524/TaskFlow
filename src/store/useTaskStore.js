import { create } from "zustand";

import {
  fetchTasks as apiFetchTasks,
  createTask as apiCreateTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from "../services/mockTaskApi";

const useTaskStore = create((set, get) => ({
  tasks: [],
loading: false,
error: null,

// Keep compatibility with existing KanbanBoard
setTasks: (updater) =>
  set(state => ({
    tasks:
      typeof updater === "function"
        ? updater(state.tasks)
        : updater,
  })),

  // Fetch tasks
  fetchAllTasks: async (initialTasks = []) => {
    set({ loading: true, error: null });

    try {
      const tasks = await apiFetchTasks(initialTasks);
      set({ tasks, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Add task
  addTask: async (task) => {
    try {
      const newTask = await apiCreateTask(task);

      set(state => ({
        tasks: [...state.tasks, newTask],
      }));

      return newTask;
    } catch (error) {
      set({ error: error.message });
    }
  },

  // Update task
  updateTask: async (id, updates) => {
    try {
      const updatedTasks = await apiUpdateTask(
        id,
        updates,
        get().tasks
      );

      set({ tasks: updatedTasks });
    } catch (error) {
      set({ error: error.message });
    }
  },

  // Delete task
  removeTask: async (id) => {
    try {
      const updatedTasks = await apiDeleteTask(
        id,
        get().tasks
      );

      set({ tasks: updatedTasks });
    } catch (error) {
      set({ error: error.message });
    }
  },
}));

export default useTaskStore;