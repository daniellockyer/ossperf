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

## License

The site code is licensed under the [MIT License](LICENSE). Third-party fonts and logos remain subject to their respective licenses.
