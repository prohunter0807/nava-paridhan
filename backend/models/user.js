const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    avatar: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      default: 'user',
    },
  },
  { timestamps: true }
);


// 🔐 HASH PASSWORD BEFORE SAVE (CRITICAL FIX)
userSchema.pre('save', async function () {
  // Only hash if password modified
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// 🔑 COMPARE PASSWORD
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


// ✅ PREVENT MODEL OVERWRITE ERROR
module.exports =
  mongoose.models.User || mongoose.model('User', userSchema);