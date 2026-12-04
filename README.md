# Mahmoud Elfeel - Developer Portfolio

Personal software engineering portfolio built with Next.js, React, and TypeScript. The workspace includes featured project previews, a public GitHub repository explorer, and resume and contact windows.

## Local development

Use Node.js 24 and install the locked dependencies.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run the existing tests with `npm test`. For a local production build, run `npm run build` and `npm start`. The build stages public assets and Next.js static files next to the standalone server.

## Hetzner container

Build and run the standalone image locally with the same filesystem and privilege settings as the host deployment.

```sh
docker build -t portfolio:local .
docker run --rm --read-only --tmpfs /tmp:rw,noexec,nosuid,nodev \
  --cap-drop ALL --security-opt no-new-privileges:true \
  -p 127.0.0.1:3000:3000 portfolio:local
```

The build needs access to npm and Google Fonts. The container listens on port 3000 as UID and GID 1000. On Hetzner, route HTTPS through the reverse proxy to this port. Pass the optional `GITHUB_TOKEN` to the running container for a higher GitHub API rate limit. See [Public GitHub catalogue](./docs/github-catalogue.md) for snapshot behavior.

### Analytics

The optional analytics and browser error reporting integrations load after the visitor consents. Visitors can change their choice through the footer Privacy control. Analytics respects Do Not Track and excludes query strings and URL hashes.

Set the public values in `.env.local` for local development or use matching Docker build arguments. Next.js embeds these values at build time. Any blank token or website ID leaves its integration disabled.

- `NEXT_PUBLIC_UMAMI_WEBSITE_ID` takes the website ID from the Umami tracking-code screen. `NEXT_PUBLIC_UMAMI_SCRIPT_SRC` defaults to `/telemetry/script.js`.
- `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` takes the token from the Cloudflare Web Analytics JS snippet.
- `NEXT_PUBLIC_SENTRY_LOADER_URL` takes the JavaScript Loader URL under Sentry's **Project Settings > Client Keys (DSN)**.

### Shareable portfolio state

The homepage stores the selected project, mode, and repository filters in query parameters. For example, `/?project=anubis&mode=security&status=active&view=graph` opens a specific workspace view.

## Contact

Mahmoud Elfeel  
[Email](mailto:mahmoudelfeelig@gmail.com) | [Website](https://elfeel.me) | [GitHub](https://github.com/elephancy)

## License

Source code is licensed under the GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`). See [LICENSE](./LICENSE).

Personal assets, screenshots, demo videos, logos, CV/resume files, and other identity/portfolio media in `public/` are not licensed for reuse without explicit permission unless a file-specific notice says otherwise.
