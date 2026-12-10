<script>
    import { signIn } from "./api.js";

    let { onLogin } = $props();

    let email = $state("");
    let password = $state("");
    let error = $state("");

    async function handleSubmit(event){
        event.preventDefault();
        error = "";
        try {
            await signIn(email, password);
            onLogin();
        } catch (err) {
            error = err.message;
        }
    }
</script>

<form onsubmit={handleSubmit}>
    <h1>Log in</h1>
    <div class="form-group">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" bind:value={email}>
    </div>
    <div class="form-group">
        <label for="password">Adgangskode</label>
        <input type="password" name="password" id="password" bind:value={password}>
    </div>
    <button type="submit">Log Ind</button>
    {#if error}
        <p class="error message">{error}</p>
    {/if}
</form>