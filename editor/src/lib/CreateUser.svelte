<script>
    import { createUser } from "./api";


    let name = $state("");
    let email = $state("");
    let password = $state("");
    let message = $state("");

    async function handleSubmit(event) {
        event.preventDefault();
        message = "";
        try {
            await createUser(name, email, password)
            message = `${email} er oprettet`
            name = "";
            email = "";
            password = "";
        } catch(err){
            message = err.message;
        }
        
    }
</script>

<form onsubmit={handleSubmit}>
    <h2>Opret bruger</h2>
    <div class="form-group">
        <label for="name">Navn</label>
        <input type="text" name="name" id="name" bind:value={name}>
    </div>
    <div class="form-group">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" bind:value={email}>
    </div>
    <div class="form-group">
        <label for="password">Password</label>
        <input type="password" name="password" id="password" autocomplete="new-password" bind:value={password}>
    </div>
    <button type="submit">Opret Bruger</button>
    {#if message}
        <p class="message">{message}</p>
    {/if}
</form>
