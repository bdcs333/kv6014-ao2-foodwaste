<svelte:head>
    <title>Create Account</title>
</svelte:head>

<header class="AuthCard__header">
    <h1>Create Account</h1>
</header>

<form action="/register" method="POST" class="AuthForm">
    <div class="split-layout">
        <div class="AuthForm__field">
            <label for="first-name">First Name</label>
            <input type="text" name="first-name" id="first-name" autocomplete="given-name" required />
        </div>
        <div class="AuthForm__field">
            <label for="last-name">Last Name</label>
            <input type="text" name="last-name" id="last-name" autocomplete="family-name" required />
        </div>
    </div>

    <div class="AuthForm__field">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" autocomplete="email" required />
    </div>

    <div class="AuthForm__field">
        <label for="password">Password</label>
        <input type="password" name="password" id="password" autocomplete="current-password" minlength="8" required />
    </div>

    <div class="AuthForm__field">
        <label for="confirm-password">Confirm Password</label>
        <input type="password" name="confirm-password" id="confirm-password" autocomplete="current-password" minlength="8" required />
    </div>

    <button class="btn" data-variant="primary" type="submit">Create Account</button>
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

    .split-layout {
        display: flex;
        gap: 2rem;

        > .AuthForm__field {
            flex: 1;
            min-width: 0;
        }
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