const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.post("/submit", async (req, res) => {
  const { name, email } = req.body;

  try {
    const response = await axios.post("http://backend:5000/", { name, email });
    res.send("Data submitted successfully via Flask backend!");
  } catch (err) {
    res.send("Error: " + err.message);
  }
});

app.listen(3000, () => {
  console.log("Frontend running on http://localhost:3000");
});
