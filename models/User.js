const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: [true, 'სახელი სავალდებულოა'], trim: true },
    lastName: { type: String, required: [true, 'გვარი სავალდებულოა'], trim: true },
    age: { type: Number, min: [0, 'ასაკი არ შეიძლება იყოს უარყოფითი'] },
    position: { type: String, trim: true },
    email: {
      type: String,
      required: [true, 'ელ-ფოსტა სავალდებულოა'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'ელ-ფოსტის ფორმატი არასწორია'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema, 'Users');
