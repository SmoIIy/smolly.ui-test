import { fileURLToPath } from "node:url";

const required = [
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
    "BETTER_AUTH_SECRET",
    "BETTER_AUTH_URL",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
];
const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0) {
    console.error(`Mangler env variables: ${missing.join(", ")}`);
    process.exit(1);
}

const { DB_USER, DB_PASSWORD, DB_NAME, DB_HOST = "localhost" } = process.env;

export const config = {
    port: process.env.PORT ?? 3000,
    databaseURL: `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:5432/${DB_NAME}`,
    editorDir:
        process.env.EDITOR_DIR ??
        fileURLToPath(new URL("../../editor/dist", import.meta.url)),
    uploadsDir: fileURLToPath(new URL("../uploads", import.meta.url)),
};
