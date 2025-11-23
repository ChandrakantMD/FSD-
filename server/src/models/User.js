const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    skills: [{ type: String }],
    education: { type: String },
    preferredDomain: { type: String },
    preferredLocation: { type: String },
    resumeLink: { type: String },
    savedInternships: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Internship' }],
  },
  { timestamps: true }
);

userSchema.methods.toSafeObject = function toSafeObject() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
