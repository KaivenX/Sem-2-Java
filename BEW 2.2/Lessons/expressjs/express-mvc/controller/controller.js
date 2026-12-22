exports.homePage = function(req, res) {
    res.send("Welcome to the Home Page!"); // Send a response for the home page
}

exports.aboutPage = (req, res) => {
    res.send("Welcome to the About Page!"); // Send a response for the about page
}
//Terminologies
//exports -> exports the singular function to be used in other files
//export.*functionName* -> exports the function with a specific name to be used in other files