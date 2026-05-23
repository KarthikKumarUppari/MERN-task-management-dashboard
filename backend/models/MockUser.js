// Mock User Model for testing without MongoDB
const bcryptjs = require('bcryptjs');
const mockDB = require('../config/mockDB');

class MockUser {
  constructor(data = {}) {
    this._id = data._id || Date.now().toString();
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this._isNew = !data._id;
  }

  async save() {
    if (this.password && !this.password.startsWith('$2a') && !this.password.startsWith('$2b')) {
      const salt = await bcryptjs.genSalt(10);
      this.password = await bcryptjs.hash(this.password, salt);
    }
    
    // Save to mock DB
    mockDB.users.set(this.email, {
      _id: this._id,
      name: this.name,
      email: this.email,
      password: this.password,
      createdAt: this.createdAt,
      updatedAt: new Date(),
    });
    
    return this;
  }

  async comparePassword(enteredPassword) {
    return await bcryptjs.compare(enteredPassword, this.password);
  }

  select(fields) {
    // For MockUser, just return this since we control the fields
    return this;
  }

  toJSON() {
    const obj = {
      _id: this._id,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
    return obj;
  }

  static async findOne(query) {
    if (query.email) {
      const user = mockDB.users.get(query.email);
      if (!user) return null;
      const mockUser = new MockUser(user);
      return mockUser;
    }
    return null;
  }

  static async findById(id) {
    for (const user of mockDB.users.values()) {
      if (user._id === id) {
        return new MockUser(user);
      }
    }
    return null;
  }
}

module.exports = MockUser;
