/*
1.Write the import statements and create an express app variable
2.Use the router imported at root path ('/')
3.Declare the port as a variable -> 3000 or 3001
4.Start the app -> .listen(port
*/


//step 1
const express = require("express");
const router = require("./route/route");
const app = express();

//step 2
app.use(router);

//step 3
const port = 3000;

//step 4
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
