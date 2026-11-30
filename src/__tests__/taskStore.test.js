import { describe, it, expect, beforeEach, vi } from "vitest";
import useTaskStore from "../store/useTaskStore";

import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/mockTaskApi";

vi.mock("../services/mockTaskApi", () => ({
  fetchTasks: vi.fn(),
  createTask: vi.fn(),
  updateTask: vi.fn(),
  deleteTask: vi.fn(),
}));

describe("TaskFlow Zustand Store", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    useTaskStore.setState({
      tasks: [],
      loading: false,
      error: null,
    });
  });

  it("should fetch tasks and manage loading state", async () => {
    const tasks = [{ id: 1, title: "Design homepage" }];

    fetchTasks.mockResolvedValue(tasks);

    await useTaskStore.getState().fetchAllTasks();

    expect(useTaskStore.getState().tasks).toEqual(tasks);
    expect(useTaskStore.getState().loading).toBe(false);
  });

  it("should add a new task", async () => {
    const newTask = { id: 2, title: "Build dashboard" };

    createTask.mockResolvedValue(newTask);

    await useTaskStore.getState().addTask(newTask);

    expect(useTaskStore.getState().tasks).toContainEqual(newTask);
  });

  it("should update an existing task", async () => {
    const oldTask = { id: 1, title: "Old task" };
    const updatedTask = { id: 1, title: "Updated task" };

    useTaskStore.setState({ tasks: [oldTask] });
    updateTask.mockResolvedValue([updatedTask]);

    await useTaskStore.getState().updateTask(1, {
      title: "Updated task",
    });

    expect(useTaskStore.getState().tasks).toEqual([updatedTask]);
  });

  it("should delete a task", async () => {
    const task = { id: 1, title: "Delete me" };

    useTaskStore.setState({ tasks: [task] });
    deleteTask.mockResolvedValue([]);

    await useTaskStore.getState().removeTask(1);

    expect(useTaskStore.getState().tasks).toEqual([]);
  });

  it("should set tasks using an updater function", () => {
    const task = { id: 1, title: "New task" };

    useTaskStore.getState().setTasks([task]);

    expect(useTaskStore.getState().tasks).toEqual([task]);
  });

  it("should handle loading state while fetching", async () => {
    let resolveFetch;

    fetchTasks.mockReturnValue(
      new Promise((resolve) => {
        resolveFetch = resolve;
      })
    );

    const promise = useTaskStore.getState().fetchAllTasks();

    expect(useTaskStore.getState().loading).toBe(true);

    resolveFetch([]);

    await promise;

    expect(useTaskStore.getState().loading).toBe(false);
  });
});