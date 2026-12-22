const express = require("express");
const mongoose = require("mongoose");

const showRoutes = require("./routes/shows-routes");

const app = express();
const PORT = 3000;

app.use("/shows", showRoutes);

mongoose
  .connect(
    "mongodb+srv://kaiven26k_db_user:LmzbXFjtmfAtiHJ3@b19-kaiven.n7att8s.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));
