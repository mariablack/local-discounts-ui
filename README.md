# local-discounts-ui

Vue 3 UI for browsing local discounts and managing authentication flows.

## Requirements

- Node.js 18+ recommended
- Yarn 1.x
- Git (to clone the repo)
- Docker (to build/run the backend)

## Install and run locally

```bash
git clone https://github.com/mariablack/local-discounts-ui
cd local-discounts-ui
yarn install
```

To set up the backend, you also need to build and run it with Docker.

### Run the dev server

```bash
yarn serve
```

### Build for production

```bash
yarn build
```

### Run lint

```bash
yarn lint
```

## Development

Starts the dev server on port `3000` (see `vue.config.js`).

## Routing

- `/` store list
- `/saved` saved items
- `/profile` profile
- `/signup` sign up
- `/login` log in
- `/verify-email?token=...` email verification
- `/reset-password?token=...` reset password
