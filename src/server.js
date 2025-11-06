import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import corsOptions from "./config/cors.js";
import { authLimiter } from "./middlewares/rateLimiter.js";
import authRoutes from "./routes/authRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import characterRoutes from "./routes/characterRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60_000, max: 100 }));

app.get("/api/status", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth/login", authLimiter);
app.use("/auth", authRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/characters", characterRoutes);
app.use("/api/reviews", reviewRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));