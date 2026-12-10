import { site, blockTypes, pages } from "../../content-model.js";

export async function seed(knex) {
    await knex("site")
        .insert({
            id: 1,
            name: site.name,
            company: site.company,
            color_primary: site.color_primary,
            color_secondary: site.color_secondary,
            color_tertiary: site.color_tertiary,
        })
        .onConflict("id")
        .ignore();

    await knex("pages")
        .insert(pages.map((page) => ({ slug: page.slug, title: page.title })))
        .onConflict("slug")
        .merge(["title"]);

    const pageRows = await knex("pages")
        .select("id", "slug")
        .whereIn(
            "slug",
            pages.map((page) => page.slug),
        );

    const fieldRows = [];
    for (const page of pages) {
        const pageId = pageRows.find((row) => row.slug === page.slug).id;
        for (const section of page.sections) {
            const fields = blockTypes[section.type].fields;
            for (const key of Object.keys(fields)) {
                fieldRows.push({
                    page_fk: pageId,
                    section: section.name,
                    key: key,
                });
            }
        }
    }

    await knex("fields")
        .insert(fieldRows)
        .onConflict(["page_fk", "section", "key"])
        .ignore();
}
