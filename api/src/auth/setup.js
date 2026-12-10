import { getMigrations } from "better-auth/db/migration";
import { auth } from "./auth.js";
import { db } from "../db/knex.js";

export async function setupAuth() {
    const { runMigrations } = await getMigrations(auth.options);
    await runMigrations();

    const email = process.env.ADMIN_EMAIL.toLowerCase();
    const existing = await db("user").where({ email }).first();
    if (existing) return;

    await auth.api.createUser({
        body: {
            email,
            password: process.env.ADMIN_PASSWORD,
            name: "Udvikler",
            role: "admin",
        },
    });
    console.log(`Oprettet devuser: ${email}`);
}
