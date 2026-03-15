import express, { Request, Response } from "express";
import cors from "cors";

import countryRoutes from "./routes/countryRoutes";

const app = express();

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
