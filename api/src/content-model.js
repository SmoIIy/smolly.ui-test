export { site, blockTypes, pages } from "../../site/smolly.config.js";

export const siteFields = {
    name: {
        label: "Sidens navn",
        type: "text",
        maxLength: 80,
        roles: ["admin"],
    },
    company: {
        label: "Virksomhed",
        type: "text",
        maxLength: 80,
        roles: ["admin"],
    },
    color_primary: {
        label: "Tekstfarve",
        type: "color",
        roles: ["admin"],
    },
    color_secondary: {
        label: "Baggrundsfarve",
        type: "color",
        roles: ["admin"],
    },
    color_tertiary: {
        label: "Accentfarve",
        type: "color",
        roles: ["admin"],
    },
    opening_hours: {
        label: "Åbningstider",
        type: "text",
        maxLength: 300,
        roles: ["admin", "user"],
    },
    phone: {
        label: "Telefon",
        type: "text",
        maxLength: 30,
        roles: ["admin", "user"],
    },
    email: {
        label: "E-mail",
        type: "text",
        maxLength: 100,
        roles: ["admin", "user"],
    },
    address: {
        label: "Adresse",
        type: "text",
        maxLength: 100,
        roles: ["admin", "user"],
    },
};
