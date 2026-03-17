import express, { Request, Response } from "express";
import rateLimit, { RateLimitRequestHandler } from "express-rate-limit";
import cors from "cors";

import countryRoutes from "./routes/countryRoutes";

const app = express();

app.set("trust proxy", 1);

const limiter: RateLimitRequestHandler = rateLimit({
  windowMs: 60 * 1000,
  max: 10,

  standardHeaders: true,
  legacyHeaders: false,

  handler: (req: Request, res: Response) => {
    console.log("BLOCKED:", req.ip);
    res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  },
});

app.use(limiter);

app.use((req, res, next) => {
  console.log("IP:", req.ip);
  next();
});

// Enable CORS for all routes
app.use(cors());

app.use(express.json());

app.get("/", async (req: Request, res: Response) => {
  res.send("Hello Globetrotter! 🌏 🇮🇳 👨🏻‍💻");
});

// Use the routes
app.use("/api", countryRoutes);

const PORT = Number(process.env.PORT) || 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
