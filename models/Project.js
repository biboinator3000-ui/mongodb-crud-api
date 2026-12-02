const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'პროექტის სახელი სავალდებულოა'], trim: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: { values: ['planned', 'active', 'completed'], message: 'სტატუსი არასწორია: {VALUE}' },
      default: 'planned',
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    technologies: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema, 'Projects');
