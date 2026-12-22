const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comment");

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
  const blogPost = await Blog.findById("6b21ef64ab135c618eeb65c7").populate(
    "comments",
  );
  console.log(blogPost);
};

const saceNewBlogError = async () => {
  const newBlogWithError = new Blog({
    title: 123,
  });
  newBlogWithError
    .save()
    .then(() => console.log("Blog post saved!"))
    .catch((e) => console.log(e));
};
BlogWithErrorr = async () => {
  try {
    const blogWithError = await Blog.findOne({ title: "Non-Existent Article" });
    console.log(blogWithError);
  } catch (err) {
    console.log(err);
  }
};

mongoose
  .connect(
    "mongodb+srv://kaiven26k_db_user:LmzbXFjtmfAtiHJ3@b19-kaiven.n7att8s.mongodb.net/monggoose_population",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      getAllBlog();
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
