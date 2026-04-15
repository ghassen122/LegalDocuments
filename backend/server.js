const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const userRouter = require("./routes/userRoute");
const templateRouter = require("./routes/templateRoute");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: [
    "http://localhost:3000",  // Admin Next.js
    "http://localhost:3001",  // Frontend alt
  ],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use("/api/user",userRouter);
app.use("/api/templates",templateRouter);

app.get("/", (req, res) => {
  res.send("API OK 🚀");
});

// Health check endpoint (pour vérifier la connexion)
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>{ console.log(`Server started on http://localhost:${PORT}`)})