import express from "express";

import { db } from "../db/knex.js";
import { blockTypes, pages } from "../content-model.js";

export const publicRouter = express.Router();

publicRouter.get("/pages/:slug", async (req, res) => {
    const page = pages.find((page) => page.slug === req.params.slug);
    if (!page) {
        return res.status(404).json({ error: "Siden findes ikke" });
    }

    const pageRow = await db("pages").where({ slug: page.slug }).first();
    const fieldRows = await db("fields").where({ page_fk: pageRow.id });
    const site = await db("site").where({ id: 1 }).first();

    const sections = [];
    for (const section of page.sections) {
        const fields = {};
        for (const key of Object.keys(blockTypes[section.type].fields)) {
            const row = fieldRows.find(
                (row) => row.section === section.name && row.key === key,
            );
            fields[key] = row.value;
        }
        sections.push({
            name: section.name,
            type: section.type,
            layout: section.layout,
            fields: fields,
        });
    }
    res.json({
        site: site,
        page: { slug: page.slug, title: page.title, sections: sections },
    });
});
