const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Please add content']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Virtual populate for author details
// postSchema.virtual('authorDetails', {
//   ref: 'User',
//   localField: 'author',
//   foreignField: '_id',
//   justOne: true
// });

// Ensure virtuals are included in JSON
// postSchema.set('toJSON', { virtuals: true });
// postSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Post', postSchema);
