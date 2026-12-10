<script>
    import { getSession, signOut } from "./lib/api.js";
    import Login  from "./lib/Login.svelte";
    import CreateUser from "./lib/CreateUser.svelte";
    import Pages from "./lib/Pages.svelte";
    import Page from "./lib/Page.svelte";
    import Settings from "./lib/Settings.svelte";

    let session = $state(null);
    let loading = $state(true);
    let slug = $state(null);
    let settings = $state(false);

    async function loadSession(){
        session = await getSession();
        loading = false;
    }

    async function handleSignOut() {
        await signOut();
        session = null;
        slug = null;
        settings = false;
    }

    function openPage(selected){
        slug = selected;
    }
    function closePage(){
        slug = null;
    }

    function openSettings(){
        settings = true;
    }

    function closeSettings(){
        settings = false;
    }

    loadSession();
</script>

{#if loading}
    <p>Loading...</p>
{:else if !session}
    <Login onLogin={loadSession} />
{:else}
    <header>
        <p>Logget ind som {session.user.name} ({session.user.role})</p>
        <button onclick={handleSignOut}>Log Ud</button>
    </header>
    <main>
        <h1>Editor</h1>
        {#if settings}
            <Settings onBack={closeSettings} />
        {:else if slug}
            <Page slug={slug} onBack={closePage} />
        {:else}
            <Pages onSelect={openPage} />
            <button onclick={openSettings}>Indstillinger</button>
            {#if session.user.role === "admin"}
                <CreateUser />
            {/if}
        {/if}
    </main>
{/if}