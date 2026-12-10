<script>
    import { getPage, saveText } from "./api.js";
    import ImageField from "./ImageField.svelte";

    let { slug, onBack } = $props();

    let page = $state(null);
    let error = $state("");
    let message = $state("");

    async function loadPage() {
        try {
            const data = await getPage(slug);
            for (const section of data.sections){
                for (const field of section.fields){
                    field.saved = field.value;
                }
            }
            page = data;
        } catch(err){
            error = err.message;
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();
        message = "";
        try {
            for (const section of page.sections){
                for (const field of section.fields){
                    if (field.type === "text" && field.value !== field.saved){
                        const row = await saveText(
                            slug,
                            section.name,
                            field.key,
                            field.value,
                        );
                        field.saved = row.value;
                    }
                }
            }
            message = "Gemt";
        } catch(err){
            message = err.message;
        }
        
    }

    loadPage();
</script>

<button onclick={onBack}>Tilbage til siderne</button>

{#if error}
    <p class="message error">{error}</p>
{:else if !page}
    <p>Henter...</p>
{:else}
    <form onsubmit={handleSubmit}>
        <h2>{page.title}</h2>
        {#each page.sections as section}
            <fieldset>
                <legend>{section.label}</legend>
                {#each section.fields as field}
                    {#if field.type === "text"}
                        <div class="form-group">
                            <label for="{section.name}-{field.key}">
                                {field.label}
                            </label>
                            {#if field.maxLength > 100}
                                <textarea name="{section.name}-{field.key}" id="{section.name}-{field.key}" maxlength={field.maxLength}
                                bind:value={field.value}></textarea>
                            {:else}
                                <input type="text" name="{section.name}-{field.key}" id="{section.name}-{field.key}" maxlength={field.maxLength} bind:value={field.value}>
                            {/if}
                        </div>
                    {:else}
                        <ImageField 
                            slug={slug}
                            section={section.name}
                            key={field.key}
                            label={field.label}
                            bind:value={field.value}
                        />
                    {/if}
                {/each}
            </fieldset>
        {/each}
        <button type="submit">Gem</button>
        {#if message}
            <p class="message">{message}</p>
        {/if}
    </form>
{/if}