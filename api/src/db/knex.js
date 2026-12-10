import knex from "knex";
import { fileURLToPath } from "node:url";
import { config } from "../config.js";

export const db = knex({
    client: "pg",
    connection: config.databaseURL,
    migrations: {
        directory: fileURLToPath(new URL("./migrations", import.meta.url)),
    },
    seeds: { directory: fileURLToPath(new URL("./seeds", import.meta.url)) },
});
