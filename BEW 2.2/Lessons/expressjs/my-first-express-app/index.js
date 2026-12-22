///Important the express module
const express = require("express");
const apiRoutes = require("./routes/api");

///Create an instance of express
const app = express();

app.use(express.urlencoded({ extended: true }));

// app.use(express.json());
//This middleware is used to parse the incoming request body as JSON. It is necessary
// to use this middleware if you want to access the request body in your route handlers.

//Will come out in exam
app.use(express.static("public"));

///Define a midedleware function
app.use((req, res, next) => {
  ///next is use when you have a middleware
  console.log(`Request method: ${req.method}, Request URL: ${req.url}`); ///log the request method and url to the console
  next(); ///call the next middleware function in the stack
});

app.use((req, res, next) => {
  console.log("Middlware 1");
  next();
});
//Application-level middleware

app.use((req, res, next) => {
  console.log("Time: ", Date.now());
  next();
}); //This middlware is application level, because it is written at the root app file, it will run no matter what route is bring accessed, it will run for all routes.

//Route-level middleware
//will be written in routers -> check api.js

///Request is What comes in
///Response is what goes out

///Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

app.get("/error", (req, res, next) => {
  const err = new Error("This is a test error");
  next(err); // Pass the error to the error handling middleware
});

///Define a route
app.get("/", (req, res) => {
  ///if i change the "/" to "/home" then the url will be http://localhost:3000/home and i will get to another page
  res.send("Hello World!");
});

app.post("/", (req, res) => {
  res.send(`Message received: ${req.body.message}`);
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

///Router Parameters
app.get("/users/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

app.use("/api", apiRoutes);

///Start the server
const port = 3000; //Define the port as a const variable
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
