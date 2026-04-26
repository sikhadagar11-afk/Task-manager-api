mkdir task-manager-api
cd task-manager-api
npm init -y
npm install express mongoose dotenv
📂 Step 2: Basic server code

👉 index.
js file banao:
TextDecoderStream
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Task Manager API Running");
});

// Sample route
app.get("/tasks", (req, res) => {
  res.json([
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Build API", completed: true }
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});