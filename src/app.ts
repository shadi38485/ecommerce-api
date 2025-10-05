import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB, watchDB } from "./db";
import api from "./routers";
import { errorHandler } from "./middleware/errorHandler";
import { mountSwagger } from "./docs/swagger";

async function bootstrap() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/api", api);

  // Error handler (آخرین میدل‌ور)
  app.use(errorHandler);

  // اتصال DB قبل از start
  await connectDB(process.env.MONGO_URI || "");
  watchDB();

  // Swagger UI
  mountSwagger(app);

  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => {
    console.log(`🚀 Server running http://localhost:${port}`);
  });
}

bootstrap().catch((e) => {
  console.error("❌ Bootstrap error:", e);
  process.exit(1);
});
