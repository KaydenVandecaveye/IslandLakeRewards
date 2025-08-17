const express = require("express");
const cors = require("cors");
const { admin, db } = require('./config/firebaseAdmin');
const userRoutes = require("./routes/userRoutes");
const dealRoutes = require("./routes/dealRoutes");

const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ 
    message: "Server is running!", 
    endpoints: ["/user", "/deal"]
  });
});

app.get("/test-db", async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();
    const users = snapshot.docs.map(doc => doc.data());
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.use("/user", userRoutes);
app.use("/deal", dealRoutes);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
