require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const {initDB} = require("./src/config/db");
const userRoutes = require("./src/routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: [
    "http://localhost:5173",       // local dev
    "https://se-cur3.netlify.app"  // deployed frontend
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.options("*", cors()); // preflight support
app.use(bodyParser.json());

// Initialize DB + Start server
const startServer = async () => {
  try {

    await initDB();

    app.use("/users", userRoutes);

    app.get("/health", (req, res) => res.json({ status: "OK" }));

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error("DB Error:", e.message);
    process.exit(1);
  }
};

startServer();
