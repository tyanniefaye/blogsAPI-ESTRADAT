const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  userId: {            
    type: String,
    required: true
  },
  comment: {           
    type: String,
    required: true
  }
});

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    title: {
      type: String,
      required: true
    },
    content: {
      type: String
    },
    author: {            
      type: String
    },
    comments: [commentSchema],

    createdAt: {
      type: Date,
      default: Date.now
    }
  });

module.exports = mongoose.model('Post', postSchema);
