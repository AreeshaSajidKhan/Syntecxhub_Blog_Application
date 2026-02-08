const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name: String,
  text: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const blogSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "Please add a title"] 
  },
  content: { 
    type: String, 
    required: [true, "Please add content"] 
  },
  coverImage: { 
    type: String,
    default: "",
  },
  category: { 
    type: String,
    default: "General",
  },
  tags: [{
    type: String,
  }],
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true,
  },
  comments: [commentSchema],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }],
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);