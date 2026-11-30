const delay = (ms = 500) =>
  new Promise(resolve => setTimeout(resolve, ms));

// Fetch tasks
export const fetchTasks = async (initialTasks = []) => {
  await delay();
  return initialTasks;
};

// Add a task
export const createTask = async (task) => {
  await delay();

  return {
    ...task,
    id: task.id || Date.now(),
  };
};

// Update a task
export const updateTask = async (id, updates, tasks) => {
  await delay();

  return tasks.map(task =>
    task.id === id ? { ...task, ...updates } : task
  );
};

// Delete a task
export const deleteTask = async (id, tasks) => {
  await delay();

  return tasks.filter(task => task.id !== id);
};