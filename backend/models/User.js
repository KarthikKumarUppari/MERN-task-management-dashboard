// Check if using mock database
if (process.env.USE_MOCK_DB === 'true') {
  module.exports = require('./MockUser');
} else {
  const mongoose = require('mongoose');
  const bcryptjs = require('bcryptjs');

  const userSchema = new mongoose.Schema(
    {
      name: {
        type: String,
        required: [true, 'Please provide a name'],
        trim: true,
        minlength: 2,
      },
      email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        match: [
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
          'Please provide a valid email',
        ],
      },
      password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 6,
        select: false,
      },
    },
    { timestamps: true }
  );

  userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
      const salt = await bcryptjs.genSalt(10);
      this.password = await bcryptjs.hash(this.password, salt);
      next();
    } catch (error) {
      next(error);
    }
  });

  userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcryptjs.compare(enteredPassword, this.password);
  };

  module.exports = mongoose.model('User', userSchema);
}
