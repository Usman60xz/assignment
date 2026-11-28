const express = require("express");
const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Welcome to WabiSkills 9th Round");
});
app.post("/register", (req, res) => {
  const fullName = req.body.fullName;
  const email = req.body.email;
  const course = req.body.course;
  console.log(req.body);

  res.send("Registration successful");
});
app.listen(3000, () => {
  console.log("the server is start running");
});
