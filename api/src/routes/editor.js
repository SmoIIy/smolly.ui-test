import express from "express";
import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { rm, writeFile } from "node:fs/promises";
import { config } from "../config.js";
import { db } from "../db/knex.js";
import { blockTypes, pages, siteFields } from "../content-model.js";

export const editorRouter = express.Router();

//TODO - lav bedre error handling
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});

editorRouter.get("/pages", (req, res) => {
    res.json(pages.map((page) => ({ slug: page.slug, title: page.title })));
});

editorRouter.get("/pages/:slug", async (req, res) => {
    const page = pages.find((page) => page.slug === req.params.slug);
    if (!page) {
        return res.status(404).json({ error: "Siden findes ikke" });
    }

    const pageRow = await db("pages").where({ slug: page.slug }).first();
    const fieldRows = await db("fields").where({ page_fk: pageRow.id });

    const sections = [];
    for (const section of page.sections) {
        const blueprint = blockTypes[section.type].fields;
        const fields = [];
        for (const key of Object.keys(blueprint)) {
            const row = fieldRows.find(
                (row) => row.section === section.name && row.key === key,
            );
            fields.push({
                key: key,
                label: blueprint[key].label,
                type: blueprint[key].type,
                maxLength: blueprint[key].maxLength,
                value: row.value,
            });
        }
        sections.push({
            name: section.name,
            label: section.label,
            type: section.type,
            fields: fields,
        });
    }
    res.json({ slug: page.slug, title: page.title, sections: sections });
});

editorRouter.put(
    "/pages/:slug/sections/:section/fields/:key",
    async (req, res) => {
        // Error handling start
        const page = pages.find((page) => page.slug === req.params.slug);
        if (!page) {
            return res.status(404).json({ error: "Siden findes ikke" });
        }

        const section = page.sections.find(
            (section) => section.name === req.params.section,
        );
        if (!section) {
            return res.status(404).json({ error: "Sektionen findes ikke" });
        }

        const field = blockTypes[section.type].fields[req.params.key];
        if (!field) {
            return res.status(404).json({ error: "Feltet findes ikke" });
        }
        if (field.type !== "text") {
            return res
                .status(400)
                .json({ error: "Feltet er ikke et tekstfelt" });
        }
        const value = req.body.value;
        if (typeof value !== "string") {
            return res.status(400).json({ error: "Værdien skal være tekst" });
        }

        if (value.length > field.maxLength) {
            return res.status(400).json({
                error: `Teksten må højst være ${field.maxLength} tegn`,
            });
        }
        //Error handling end
        const pageRow = await db("pages").where({ slug: page.slug }).first();
        const rows = await db("fields")
            .where({
                page_fk: pageRow.id,
                section: section.name,
                key: req.params.key,
            })
            .update({ value: value })
            .returning(["section", "key", "value"]);
        res.json(rows[0]);
    },
);

editorRouter.post(
    "/pages/:slug/sections/:section/fields/:key/image",
    upload.single("file"),
    async (req, res) => {
        const page = pages.find((page) => page.slug === req.params.slug);
        if (!page) {
            return res.status(404).json({ error: "Siden findes ikke" });
        }
        const section = page.sections.find(
            (section) => section.name === req.params.section,
        );
        if (!section) {
            return res.status(404).json({ error: "Sektionen findes ikke" });
        }

        const field = blockTypes[section.type].fields[req.params.key];
        if (!field) {
            return res.status(404).json({ error: "Feltet findes ikke" });
        }

        if (field.type !== "image") {
            return res
                .status(400)
                .json({ error: "Feltet er ikke et billedfelt" });
        }

        if (!req.file) {
            return res.status(400).json({ error: "Der mangler et billede" });
        }

        const buffer = req.file.buffer;
        let extension;
        if (buffer.toString("hex", 0, 3) === "ffd8ff") {
            extension = "jpg";
        } else if (buffer.toString("hex", 0, 8) === "89504e470d0a1a0a") {
            extension = "png";
        } else if (
            buffer.toString("hex", 0, 4) === "52494646" &&
            buffer.toString("hex", 8, 12) === "57454250"
        ) {
            extension = "webp";
        } else {
            return res
                .status(400)
                .json({ error: "Billedet skal være JPEG, PNG eller WebP" });
        }

        const pageRow = await db("pages").where({ slug: page.slug }).first();
        const row = await db("fields")
            .where({
                page_fk: pageRow.id,
                section: section.name,
                key: req.params.key,
            })
            .first();

        const filename = `${randomUUID()}.${extension}`;
        await writeFile(path.join(config.uploadsDir, filename), buffer);

        const rows = await db("fields")
            .where({ id: row.id })
            .update({ value: `/uploads/${filename}` })
            .returning(["section", "key", "value"]);

        if (row.value) {
            const oldFile = path.basename(row.value);
            await rm(path.join(config.uploadsDir, oldFile), { force: true });
        }

        res.json(rows[0]);
    },
);

editorRouter.use((err, req, res, next) => {
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ error: "Billedet må højst være 5 MB" });
    }
    if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message });
    }
    next(err);
});

editorRouter.get("/site", async (req, res) => {
    const row = await db("site").where({ id: 1 }).first();

    const fields = [];
    for (const key of Object.keys(siteFields)) {
        const field = siteFields[key];
        if (field.roles.includes(req.user.role)) {
            fields.push({
                key: key,
                label: field.label,
                type: field.type,
                maxLength: field.maxLength,
                value: row[key],
            });
        }
    }
    res.json(fields);
});

editorRouter.put("/site/:key", async (req, res) => {
    const key = req.params.key;
    if (!Object.hasOwn(siteFields, key)) {
        return res.status(404).json({ error: "Indstillingen findes ikke" });
    }

    const field = siteFields[key];
    if (!field.roles.includes(req.user.role)) {
        return res
            .status(403)
            .json({ error: "Du må ikke ændre denne indstilling" });
    }

    const value = req.body.value;
    if (typeof value !== "string") {
        return res.status(400).json({ error: "Værdien skal være tekst" });
    }
    if (field.type === "color" && !/^#[0-9a-fA-F]{6}$/.test(value)) {
        return res
            .status(400)
            .json({ error: "Farven skal skrives som #rrggbb" });
    }
    if (field.type === "text" && value.length > field.maxLength) {
        return res.status(400).json({
            error: `Teksten må højst være ${field.maxLength} tegn`,
        });
    }
    const rows = await db("site")
        .where({ id: 1 })
        .update({ [key]: value })
        .returning([key]);

    res.json({ key: key, value: rows[0][key] });
});
