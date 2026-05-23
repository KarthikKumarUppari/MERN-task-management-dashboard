// Mock Task Model for testing without MongoDB
const mockDB = require('../config/mockDB');

class MockTask {
  constructor(data = {}) {
    this._id = data._id || Date.now().toString();
    this.title = data.title;
    this.description = data.description || '';
    this.status = data.status || 'Pending';
    this.priority = data.priority || 'Medium';
    this.dueDate = data.dueDate || null;
    this.user = data.user;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  async save() {
    const taskData = {
      _id: this._id,
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      dueDate: this.dueDate,
      user: this.user,
      createdAt: this.createdAt,
      updatedAt: new Date(),
    };

    // Save to mock DB
    const userTasks = mockDB.tasks.get(this.user) || [];
    const existingIndex = userTasks.findIndex(t => t._id === this._id);
    
    if (existingIndex >= 0) {
      userTasks[existingIndex] = taskData;
    } else {
      userTasks.push(taskData);
    }
    
    mockDB.tasks.set(this.user, userTasks);
    return this;
  }

  static async find(query) {
    if (query.user) {
      const userTasks = mockDB.tasks.get(query.user) || [];
      return userTasks.map(t => new MockTask(t))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return [];
  }

  static async findById(id) {
    for (const userTasks of mockDB.tasks.values()) {
      const taskData = userTasks.find(t => t._id === id);
      if (taskData) {
        return new MockTask(taskData);
      }
    }
    return null;
  }

  static async findByIdAndDelete(id) {
    for (const userId of mockDB.tasks.keys()) {
      const userTasks = mockDB.tasks.get(userId);
      const filteredTasks = userTasks.filter(t => t._id !== id);
      
      if (filteredTasks.length !== userTasks.length) {
        mockDB.tasks.set(userId, filteredTasks);
        return { _id: id };
      }
    }
    return null;
  }
}

module.exports = MockTask;
