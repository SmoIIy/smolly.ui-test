import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import pg from "pg";
import { config } from "../config.js";

export const auth = betterAuth({
    database: new pg.Pool({ connectionString: config.databaseURL }),
    emailAndPassword: { enabled: true, disableSignUp: true },
    trustedOrigins:
        process.env.TRUSTED_ORIGINS?.split(",").map((origin) =>
            origin.trim().replace(/\/+$/, ""),
        ) ?? [],
    plugins: [admin()],
});
