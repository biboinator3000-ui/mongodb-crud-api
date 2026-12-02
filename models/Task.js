const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'დავალების სახელი სავალდებულოა'], trim: true },
    completed: { type: Boolean, default: false },
    priority: {
      type: String,
      enum: { values: ['low', 'medium', 'high'], message: 'პრიორიტეტი არასწორია: {VALUE}' },
      default: 'medium',
    },
    dueDate: { type: Date },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema, 'Tasks');
