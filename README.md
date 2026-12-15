# ossperf.com

Single-page list of open-source performance contributions and headline benchmark wins, built with [Astro](https://astro.build/) and deployed to GitHub Pages.

## Local Development

Tools are managed with `mise` (`mise.toml`).

```bash
bun install
bun run dev
```

Build and type-check:

```bash
bun run build
```

## Adding Contributions

Edit `src/data/contributions.ts` and push to `main` to deploy automatically via GitHub Actions.

## Custom Domain DNS (`ossperf.com`)

Configure the following DNS records at your registrar for GitHub Pages apex domain hosting:

**A records for `ossperf.com` (`@`):**
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

**Optional AAAA records for `ossperf.com` (`@`):**
- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

**Optional `www` CNAME:**
- `www` -> `daniellockyer.github.io`
