const express = require("express");
const cors = require("cors");
const config = require("./config/index");
const db = require("./config/database");
const { notFound, globalErrorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(cors());

// mount routes
require("./routes/index")(app, db);

app.use(notFound);
app.use(globalErrorHandler);

app.listen(config.port, () => {
 
  console.log(`Server running on http://localhost:${config.port}`);
  
});