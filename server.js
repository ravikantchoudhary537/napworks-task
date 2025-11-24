import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 200
  })
);


app.use("/api", authRoutes);
app.use("/api/posts", postRoutes);


app.use(errorHandler);


app.listen(PORT, () => console.log(`Server running on ${PORT}`));
