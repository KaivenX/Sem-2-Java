const { Schema, model } = require("mongoose");

const CommentSchema = new Schema({
  user: String,
  content: String,
  vtes: Number,
});

const Comment = model("Comment", CommentSchema);

module.exports = Comment;
