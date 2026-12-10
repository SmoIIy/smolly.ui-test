<script>
    import { getPages } from "./api.js";

    let { onSelect } = $props();

    let pages = $state([]);
    let error = $state("");

    async function loadPages() {
        try {
            pages = await getPages();
        } catch (err){
            error = err.message;
        }
        
    }
    loadPages();
</script>

<h2>Sider</h2>
<ul>
    {#each pages as page}
        <li>
            <button onclick={()=> onSelect(page.slug)}>{page.title}</button>
        </li>
    {/each}
</ul>
{#if error}
    <p class="error message">{error}</p>
{/if}