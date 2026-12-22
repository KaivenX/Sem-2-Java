const express = require("express");

const router = express.Router();

///Define a route for the API
router.get("/", (req, res) => {
  res.send("API Home Page");
});

router.get("/users", (req, res) => {
  res.send("Users List");
});
router.get("/users/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

module.exports = router;

//Router-Level Middleware
router.use((req, res, next) => {
  console.log("API Router Middleware");
  next();
}); //This middleware will be executed for all routes defined in this router.

//Route-level middleware
const routeLevelMiddleware = (req, res, next) => {
  console.log("Only /api/user route will see this console log message");
  next();
};

router.get("/user", (req, res) => {
  res.send("Users Page Router");
});

router.get("/user/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});
