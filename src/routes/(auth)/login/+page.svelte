<svelte:head>
    <title>Login</title>
</svelte:head>

<header class="AuthCard__header">
    <h1>Sign In</h1>
</header>

<form action="/login" method="POST" class="AuthForm">
    <div class="AuthForm__field">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" autocomplete="email" required />
    </div>
    <div class="AuthForm__field">
        <label for="password">Password</label>
        <input type="password" name="password" id="password" autocomplete="current-password" required />
    </div>
    <div class="split-layout">
        <button class="Button" data-variant="primary" type="submit">Sign In</button>
        <button class="Button" data-variant="secondary" type="button">Register</button>
    </div>
</form>