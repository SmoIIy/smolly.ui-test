export const site = {
    name: "Min side",
    company: "Min virksomhed",
    color_primary: "#1a1a1a",
    color_secondary: "#f5f5f5",
    color_tertiary: "#c0392b",
};

export const blockTypes = {
    hero: {
        layouts: ["image-left", "image-right"],
        fields: {
            title: { label: "Overskrift", type: "text", maxLength: 80 },
            image: { label: "Billede", type: "image" },
        },
    },
    text: {
        layouts: [],
        fields: {
            title: { label: "Overskrift", type: "text", maxLength: 80 },
            body: { label: "Tekst", type: "text", maxLength: 1000 },
        },
    },
};

export const pages = [
    {
        slug: "forside",
        title: "Forside",
        sections: [
            {
                name: "hero",
                label: "Topbillede",
                type: "hero",
                layout: "image-left",
            },
            {
                name: "intro",
                label: "Introduktion",
                type: "text",
                layout: null,
            },
        ],
    },
    {
        slug: "kontakt",
        title: "Kontakt",
        sections: [
            {
                name: "kontakt",
                label: "Kontakt",
                type: "text",
                layout: null,
            },
        ],
    },
];
