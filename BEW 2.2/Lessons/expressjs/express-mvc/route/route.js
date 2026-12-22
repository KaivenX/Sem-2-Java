const express = require('express');// Import the express package
const router = express.Router();// Create an express router variable
const controller = require('../controller/controller'); //Import the controller file

router.get('/', controller.homePage);
router.get('/about', controller.aboutPage);

module.exports = router; // Export the router variable to be used in other files