# GitHub Profile Readme Stats

Get dynamically generated GitHub stats for your readmes with a fresh look!

## Features

- **Accurate Stats**: Counts total commits, PRs, issues, and contributions.
- **Top Languages**: Visualizes your most used languages.
- **Streaks**: Tracks your current and longest contribution streaks.
- **Caching**: Optimized with Vercel edge caching for performance (1800s cache).
- **Customizable**: Choose from built-in themes like `light` and `dark`.

## Themes

Customize the appearance of your stats card by appending the `&theme=` query parameter.

| Theme | Preview |
| :--- | :--- |
| `light` | Default light theme |
| `dark` | GitHub dark mode |

**Usage:**
`https://k-charts.vercel.app/api?username=kishore08-07&theme=dark`

## Deploy Your Own

The best way to use this is to deploy it to your own Vercel account. This ensures you have your own rate limits and full control.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fyour-repo&env=GH_TOKEN)

### Deployment Steps

1.  **Click the "Deploy" button** above.
2.  **Create a GitHub Personal Access Token (PAT)**:
    -   Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens).
    -   Generate a new token (classic).
    -   Select the `repo` and `read:user` scopes.
    -   Copy the token.
3.  **Configure Environment Variables**:
    -   In the Vercel deployment flow, you will be asked for `GH_TOKEN`.
    -   Paste your GitHub PAT there.
4.  **Deploy**: Click "Deploy" and wait for it to finish.

## Usage

Once deployed, copy your Vercel URL and add it to your `README.md`:

```markdown
![My Stats](https://k-charts.vercel.app/api?username=kishore08-07)
```
