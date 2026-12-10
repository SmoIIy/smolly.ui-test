import express from "express";
import { mkdir } from "node:fs/promises";
import { toNodeHandler } from "better-auth/node";
import { config } from "./config.js";
import { db } from "./db/knex.js";
import { auth } from "./auth/auth.js";
import { setupAuth } from "./auth/setup.js";
import { publicRouter } from "./routes/public.js";
import { editorRouter } from "./routes/editor.js";
import { requireAuth } from "./middleware/requireAuth.js";

const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api", publicRouter);
app.use("/api/editor", requireAuth, editorRouter);

app.use("/uploads", express.static(config.uploadsDir));

app.use("/admin", express.static(config.editorDir));
app.get("/admin/*splat", (req, res) => {
    res.sendFile("index.html", { root: config.editorDir });
});

await mkdir(config.uploadsDir, { recursive: true });
await db.migrate.latest();
await db.seed.run();
await setupAuth();

app.listen(config.port, () =>
    console.log(`API er live på port ${config.port}`),
);
