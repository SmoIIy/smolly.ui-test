<script>
    import { getSite, saveSite } from "./api.js";

    let { onBack } = $props();

    let fields = $state(null);
    let error = $state("")
    let message = $state("");

    async function loadSite(){
        try {
            const data = await getSite();
            for (const field of data){
                field.saved = field.value;
            }
            fields = data;
        } catch (err) {
            error = err.message;
        }
    }

    async function handleSubmit(event){
        event.preventDefault();
        message = "";
        try {
            for (const field of fields){
                if (field.value !== field.saved){
                    const row = await saveSite(field.key, field.value);
                    field.saved = row.value
                }
            }
            message = "Gemt";
        } catch (err) {
            message = err.message;
        }
    }

    loadSite();
</script>

<button onclick={onBack}>Tilbage til siderne</button>

{#if error}
    <p class="message">{error}</p>
{:else if !fields}
    <p>Henter...</p>
{:else}
    <form onsubmit={handleSubmit}>
        <h2>Indstillinger</h2>
        {#each fields as field}
            <div class="form-group">
                <label for="site-{field.key}">{field.label}</label>
                {#if field.type === "color"}
                    <input type="color" name="site-{field.key}" id="site-{field.key}" bind:value={field.value}>
                {:else if field.maxLength > 100}
                    <textarea name="site-{field.key}" id="site-{field.key}" maxlength={field.maxLength} bind:value={field.value}></textarea>
                {:else}
                    <input type="text" id="site-{field.key}" maxlength={field.maxLength} bind:value={field.value}>
                {/if}
            </div>
        {/each}
        <button type="submit">Gem</button>
        {#if message}
            <p class="message">{message}</p>
        {/if}
    </form>
{/if}