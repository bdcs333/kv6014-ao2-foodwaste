# KV6014 Food Waste Management Web App

Food waste management web application developed by Group AO2 as part of the module KV6014 Computing Group Project. This application is designed to help students reduce food waste, track food habits and discover recipes with AI!

## Live Application

[Access the application](https://kv6014-ao2-foodwaste.onrender.com/)

User test login credentials:
- **Email**:    example@xmail.com
- **Password**: 1234567890

## Tech Stack

| Technology | Purpose |
|------------|---------|
| SvelteKit | Frontend and server-side application framework |
| TypeScript | Static type checking |
| CSS | Responsive styling |
| Supabase | Authentication and database management |
| PostgreSQL | Relational data storage |
| Google Gemini API | AI recipe generation |
| Zod | Input and AI response validation |
| Chart.js | Data visualisation |
| Lucide Svelte | Interface icons |
| Git and GitHub | Version control and collaboration |
| Render | Application deployment |


## Prerequisites

Before setting up your project locally, ensure that you have:

- **Node.js** 22.17.1 or a compatible version
- **npm**
- A **Supabase** project with your project URL and API keys ready
- A **Google Gemini API key**

## Installation

### 1. Clone the repository

```sh
git clone https://github.com/bdcs333/kv6014-ao2-foodwaste.git
```

### 2. Navigate to the project directory

```sh
cd kv6014-ao2-foodwaste
```

### 3. Install dependencies

```sh
npm i
```

### 4. Create .env file

Create the environment variables '.env' file in the project root using '.env.example' as a template. Configure the '.env' file before building the application.


### 5. Start the developement server

```sh
npm run dev
```

## Production Build

Build the application using the SvelteKit Node adapter.

```sh
npm run build
```

Run the production server locally.

```sh
node --env-file=.env build/index.js
```

Open http://localhost:3000 in your browser.
