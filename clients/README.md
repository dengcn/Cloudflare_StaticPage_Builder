# Clients

One folder per client. Create one with:

```bash
npm run new-client -- <slug> --from <preset> [--name "Business Name"] [--domain example.com]
```

```
clients/<slug>/
  site.config.ts   the client's SiteConfig (edit this)
  assets/          the client's images + PDFs, referenced as /assets/site/<file>
  client.json      { name, preset, pagesProject, domain, createdAt }
```

Select with `npm run use-client <slug>`; on Cloudflare Pages set `CLIENT=<slug>`.
See ONBOARDING.md §2.
