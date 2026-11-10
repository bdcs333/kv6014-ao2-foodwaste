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
        <button class="btn" data-variant="primary" type="submit">Sign In</button>
        <button class="btn" data-variant="secondary" type="button">Register</button>
    </div>
</form>

<style>
    .btn {
        background-color: #007bff;
        color: #fff;
        border: none;
        padding: 10px 20px;
        font-size: 16px;
        cursor: pointer;
        border-radius: .5rem;
        width: 100%;
    }

    .btn:hover {
        background-color: #0056b3;
    }

    .AuthForm > .AuthForm__field {
        flex: 1;
        min-width: 0;
    }

    .split-layout {
        display: flex;
        gap: 2rem;

    }

    .AuthCard__header {
        text-align: center;
        margin-bottom: 2rem;
    }

    .AuthForm__field {
        margin-bottom: 2rem;

        label {
            display: block;
            margin-bottom: 0.5rem;
        }

        input {
            box-sizing: border-box;
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
    }
</style>