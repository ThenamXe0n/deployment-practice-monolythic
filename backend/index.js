const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>server is live</h1>");
});

app.get("/health", (req, res) => {
  res.json({
    name: "nameet mandwal's server",
    status: "healthy",
    message: "server is healthy !!",
  });
});
app.get("/abc", (req, res) => {
  res.send("working");
  // res.daaru
});

app.listen(8080, () => {
  console.log("server is running on 8080");
});
