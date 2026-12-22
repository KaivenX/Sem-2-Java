const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://kaiven26k_db_user:LmzbXFjtmfAtiHJ3@b19-kaiven.n7att8s.mongodb.net/mongoose-blog",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    author: "Test Author",
    published: true,
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });

  await article.save();
};

// saveNewBlog();

const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};

// getAllBlogs();

const getOneBlog = async () => {
  const oneArticles = await Blog.findOne({});
  console.log(oneArticles);
};

// getOneBlog();

const getOneBlogById = async () => {
  const oneArticles = await Blog.findById("6b1a1348843090f23bb6e817");
  console.log(oneArticles);
};

// getOneBlogById();

const updateBlog = async () => {
  const article = await Blog.findById("6b1a46ecc11c6b590a326a34");
  article.title = "The Most Awesomest Post Ever!!";
  article.save();
  console.log(article);
};

updateBlog();

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a13189cb89fd5f7331380");
  console.log(article);
};

// deleteBlog();

const deleteManyBlogs = async () => {
  const articles = await Blog.deleteMany({
    title: "The Most Awesomest Post Ever!!",
  });
  console.log(articles);
};

// deleteManyBlogs();

// const createErrorBlog = async () => {
//   const errorBlog = new Blog({
//     title: "This is a new post",
//     slug: "This-IsA-New-Post",
//     author: "Morgan Freeman",
//   });
//   await errorBlog.save();
//   console.log(errorBlog);
// };

// createErrorBlog();
