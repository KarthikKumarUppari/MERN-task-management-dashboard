// Mock in-memory database for testing without MongoDB
// This is for development/testing only - NOT for production!

const users = new Map(); // Store users by email
const tasks = new Map(); // Store tasks by user ID

const mockDB = {
  users,
  tasks,
  
  // User methods
  async createUser(userData) {
    const id = Date.now().toString();
    const user = { _id: id, ...userData };
    users.set(userData.email, user);
    return user;
  },

  async findUserByEmail(email) {
    return users.get(email) || null;
  },

  async findUserById(id) {
    for (const user of users.values()) {
      if (user._id === id) return user;
    }
    return null;
  },

  // Task methods
  async createTask(taskData) {
    const id = Date.now().toString();
    const task = { _id: id, createdAt: new Date(), updatedAt: new Date(), ...taskData };
    const userTasks = tasks.get(taskData.user) || [];
    userTasks.push(task);
    tasks.set(taskData.user, userTasks);
    return task;
  },

  async findTasksByUser(userId) {
    return tasks.get(userId) || [];
  },

  async findTaskById(taskId) {
    for (const userTasks of tasks.values()) {
      const task = userTasks.find(t => t._id === taskId);
      if (task) return task;
    }
    return null;
  },

  async updateTask(taskId, updates) {
    for (const userTasks of tasks.values()) {
      const taskIndex = userTasks.findIndex(t => t._id === taskId);
      if (taskIndex !== -1) {
        userTasks[taskIndex] = { ...userTasks[taskIndex], ...updates, updatedAt: new Date() };
        return userTasks[taskIndex];
      }
    }
    return null;
  },

  async deleteTask(taskId) {
    for (const userId of tasks.keys()) {
      const userTasks = tasks.get(userId);
      const filteredTasks = userTasks.filter(t => t._id !== taskId);
      if (filteredTasks.length !== userTasks.length) {
        tasks.set(userId, filteredTasks);
        return true;
      }
    }
    return false;
  },

  clear() {
    users.clear();
    tasks.clear();
  }
};

module.exports = mockDB;
