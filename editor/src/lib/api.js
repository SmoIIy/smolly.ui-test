export async function getSession() {
    const res = await fetch("/api/auth/get-session");
    if (!res.ok) throw new Error("Kunne ikke hente session");
    return res.json();
}

export async function signIn(email, password) {
    const res = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (res.status === 401) {
        throw new Error("Forkert email eller adgangskode");
    }
    if (!res.ok) throw new Error("Kunne ikke logge ind");
}

export async function signOut() {
    const res = await fetch("/api/auth/sign-out", {
        method: "POST",
    });
    if (!res.ok) throw new Error("Kunne ikke logge ud");
}

export async function createUser(name, email, password) {
    const res = await fetch("/api/auth/admin/create-user", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ name, email, password, role: "user" }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
}

export async function getPages() {
    const res = await fetch("/api/editor/pages");
    if (!res.ok) throw new Error("Kunne ikke hente sider");
    return res.json();
}

export async function getPage(slug) {
    const res = await fetch(`/api/editor/pages/${slug}`);
    if (!res.ok) throw new Error("Kunne ikke hente siden");
    return res.json();
}

export async function saveText(slug, section, key, value) {
    const res = await fetch(
        `/api/editor/pages/${slug}/sections/${section}/fields/${key}`,
        {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ value: value }),
        },
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function uploadImage(slug, section, key, file) {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch(
        `/api/editor/pages/${slug}/sections/${section}/fields/${key}/image`,
        {
            method: "POST",
            body: form,
        },
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function getSite() {
    const res = await fetch("/api/editor/site");
    if (!res.ok) throw new Error("Kunne ikke hente indstillingerne");
    return res.json();
}

export async function saveSite(key, value) {
    const res = await fetch(`/api/editor/site/${key}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: value }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}
