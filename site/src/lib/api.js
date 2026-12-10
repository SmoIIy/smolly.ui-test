const apiUrl = process.env.API_URL ?? "http://localhost:3000";

export async function getPage(slug) {
    const res = await fetch(`${apiUrl}/api/pages/${slug}`);
    if (res.status === 404) {
        return null;
    }
    return res.json();
}
