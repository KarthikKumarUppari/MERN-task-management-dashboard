// Check if using mock database
if (process.env.USE_MOCK_DB === 'true') {
  module.exports = require('./MockTask');
} else {
  const mongoose = require('mongoose');

  const taskSchema = new mongoose.Schema(
    {
      title: {
        type: String,
        required: [true, 'Please provide a task title'],
        trim: true,
        maxlength: 100,
      },
      description: {
        type: String,
        trim: true,
        maxlength: 500,
      },
      status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending',
      },
      priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium',
      },
      dueDate: {
        type: Date,
      },
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    },
    { timestamps: true }
  );

  module.exports = mongoose.model('Task', taskSchema);
}
