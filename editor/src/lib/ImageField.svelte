<script>
    import { uploadImage } from "./api.js";

    let { slug, section, key, label, value = $bindable() } = $props();

    let message = $state("");

    async function handleChange(event) {
        const file = event.target.files[0];
        if(!file){
            return;
        }
        message = "Uploader...";
        try{
            const row = await uploadImage(slug, section, key, file);
            value = row.value;
            message = "Billedet er gemt";
        } catch (err) {
            message = err.message;
        }
        
    }
</script>

<div class="form-group">
    <label for="{section}-{key}">{label}</label>
    {#if value}
        <img src={value} alt="Nuværende billede">
    {/if}
    <input type="file" name="{section}-{key}" id="{section}-{key}" accept="image/jpeg, image/png, image/webp" onchange={handleChange}>
    {#if message}
        <p class="message">{message}</p>
    {/if}
</div>

<style>
    img {
        display: block;
        max-width: 300px;
    }
</style>