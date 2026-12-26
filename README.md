[![Build](https://github.com/laststance/laststance.io/actions/workflows/build.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/build.yml)
[![Typecheck](https://github.com/laststance/laststance.io/actions/workflows/typecheck.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/typecheck.yml)
[![Lint](https://github.com/laststance/laststance.io/actions/workflows/lint.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/lint.yml)
[![Chrome E2E Tests](https://github.com/laststance/laststance.io/actions/workflows/playwright-chrome.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/playwright-chrome.yml)
[![iPad Pro 11 E2E Tests](https://github.com/laststance/laststance.io/actions/workflows/playwright-iPad-Pro-11.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/playwright-iPad-Pro-11.yml)
[![iPhone 14 E2E Tests](https://github.com/laststance/laststance.io/actions/workflows/playwright-iPhone-14.yml/badge.svg)](https://github.com/laststance/laststance.io/actions/workflows/playwright-iPhone-14.yml)
[![Covered by Argos Visual Testing](https://argos-ci.com/badge.svg)](https://app.argos-ci.com/ryota-murakami/laststance.io/reference)

<h1>Laststance.io </h1>

The [Laststance.io](https://www.laststance.io/) website built using [Tailwind UI](https://tailwindui.com), [Tailwind CSS](https://tailwindcss.com) and [Next.js](https://nextjs.org).

## Getting started

First, install [Node.js](https://nodejs.org/en) 26 (the exact version is in `.node-version`). Then install the dependencies with [pnpm](https://pnpm.io/installation):

```bash
pnpm install
```

Next, create a `.env.local` file in the root of your project and set `NEXT_PUBLIC_SITE_URL` to your site's public URL.

```
NEXT_PUBLIC_SITE_URL=https://example.com
```

Next, run the development server:

```bash
pnpm dev
```

Finally, open [http://localhost:3939](http://localhost:3939) in your browser to view the website.

## Local build credentials with 1Password

`pnpm build` and `pnpm analyze` resolve `SENTRY_AUTH_TOKEN` using `op run`.
Keep `.env.sentry.1password` ignored and store only a reference in it:

```dotenv
SENTRY_AUTH_TOKEN="op://vault/item/field"
```

Install 1Password CLI and enable its desktop integration. Remove the plaintext
token from `.env.sentry-build-plugin` after verifying the reference. Explicit
values take precedence; `SENTRY_AUTH_TOKEN="" pnpm build` intentionally disables
source-map uploads. CI and Vercel use their injected environment without requiring
local 1Password access. `pnpm dev` and `pnpm start` do not need the build-only token.

## Creating New Blog Posts

You can easily generate a new blog post template using the built-in script:

```bash
pnpm gen
```

Enter the title and description. The generator creates `content.mdx` and
`page.tsx` under `src/app/articles/<slug>/`, dated today in JST. Write the body
in `content.mdx`. Run `pnpm gen:manifest` after editing the article metadata.

### Code readers can edit

Wrap normal code blocks in `<Playground>`. No import is needed.

````mdx
<Playground title="A counter" dependencies={{ clsx: '2.1.1' }}>

```jsx
export default function App() {
  return <p>Edit me</p>
}
```

</Playground>
````

- A `jsx` block runs as a React 19 app and may import the npm packages in `dependencies`. Add a `css` block to style it.
- `template="static"` shows an `html` block instead. Link the `css` block with `<link rel="stylesheet" href="styles.css" />`.
- Use one block per language. A wrong block stops the build with a message.
- The code runs on codesandbox.io through [Sandpack](https://sandpack.codesandbox.io/). Without JavaScript, readers see the plain code.

## Design Language

The visual system — color tokens, typography scale, spacing grid, motion patterns, and editorial voice — is documented in [DESIGN.md](./DESIGN.md). It surfaces decisions already baked into `src/lib/design-tokens.ts` and the component primitives in `src/components/ui/primitives/`.

## License

This site template is a commercial product and is licensed under the [Tailwind UI license](https://tailwindui.com/license).

## Learn more

To learn more about the technologies used in this site template, see the following resources:

- [Tailwind CSS](https://tailwindcss.com/docs) - the official Tailwind CSS documentation
- [Next.js](https://nextjs.org/docs) - the official Next.js documentation
- [Headless UI](https://headlessui.dev) - the official Headless UI documentation
- [MDX](https://mdxjs.com) - the MDX documentation
