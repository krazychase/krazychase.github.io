# krazychase.github.io

Personal website built with React, TypeScript, and Vite, automatically deployed to GitHub Pages.

## Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions. The deployment happens automatically when code is pushed to the `main` branch.

### How it works

1. **Build Process**: `npm run build` type-checks the app and builds it into `build/` using Vite
2. **Deployment**: The built files are deployed to GitHub Pages using the `gh-pages` npm package
3. **GitHub Action**: The `.github/workflows/deploy.yml` workflow handles the entire process

### Manual Deployment

You can also deploy manually using:

```bash
npm run deploy
```

This will build the project and deploy it to the `gh-pages` branch.

## Automatic dependency updates

Dependabot checks npm and GitHub Actions weekly. Its patch and minor update PRs
are squash-merged after successful type-checking, build, and tests, then deployment is explicitly triggered
using `GITHUB_TOKEN`. No additional secrets are needed.
Major updates and updates without a recognized patch/minor classification require
manual review and merging.

Enable squash merging and Dependabot security updates in repository settings.

## Development

Use Node.js 22.22.2 or newer on the Node 22 release line.

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```