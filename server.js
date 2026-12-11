
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("EMO Robot AI Server is Running!");
});

app.get("/test", (req, res) => {
  res.json({
    robot: "EMO",
    status: "Online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EMO Server running on port ${PORT}`);
});
