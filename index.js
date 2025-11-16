// index.js
const express = require("express");
const bodyParser = require("body-parser");

const general_routes = require("./general.js").general;
const auth_routes = require("./auth_users.js").authenticated;

const app = express();

app.use(bodyParser.json());

// mount routers
app.use("/customer", auth_routes);    // registered users
app.use("/", general_routes);         // general users

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
