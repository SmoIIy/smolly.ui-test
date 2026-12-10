export function up(knex) {
    return knex.schema
        .createTable("site", (table) => {
            table.increments("id");
            table.string("name", 255).notNullable();
            table.string("company", 255).notNullable();
            table.string("color_primary", 7).notNullable();
            table.string("color_secondary", 7).notNullable();
            table.string("color_tertiary", 7).notNullable();
            table.text("opening_hours");
            table.string("phone", 255);
            table.string("email", 255);
            table.string("address", 255);
        })
        .createTable("pages", (table) => {
            table.increments("id");
            table.string("title", 255).notNullable();
            table.string("slug", 255).notNullable().unique();
        })
        .createTable("fields", (table) => {
            table.increments("id");
            table
                .integer("page_fk")
                .notNullable()
                .references("id")
                .inTable("pages")
                .onDelete("CASCADE");
            table.string("section", 255).notNullable();
            table.string("key", 255).notNullable();
            table.text("value");
            table.unique(["page_fk", "section", "key"]);
        });
}

export function down(knex) {
    return knex.schema
        .dropTableIfExists("fields")
        .dropTableIfExists("pages")
        .dropTableIfExists("site");
}
