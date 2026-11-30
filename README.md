# LovePuppy

A responsive LovePuppy website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router and Lucide.

## Development

Use Node.js 22 or newer.

```sh
npm install
npm run dev
npm run lint
npm run build
```

The site uses hash-addressed pages such as `/#gut-test`, `/#report`, `/#science`, and `/#contact`. Legacy paths from the original project remain mapped to the closest LovePuppy destination.

## Enquiry forms

The test and contact forms validate in the browser and submit JSON to `VITE_CONTACT_FORM_ENDPOINT`. Set that value in the deployment environment to a service that accepts the form payload. If no endpoint is configured, submission is explicitly disabled and the form reports that state rather than showing a false success.

Both enquiry types use the shared rounded form panel, visible labels, native validation and keyboard focus styles. Field names and submission payloads remain the same.

## Content and assets

Page copy and scientific disclaimers live in `src/content/lovepuppy.ts`. Shared navigation, page transitions, motion primitives and responsive styles are kept separately under `src/components`, `src/pages`, `src/lib`, and `src/styles`. The supplied LovePuppy logo is served from `public/assets/lovepuppy-logo.png`.

The home hero uses layered CSS artwork and Framer Motion for pointer depth and scroll motion without a WebGL dependency. The microbiome scene is an illustrative SVG, not a depiction of test results; its zoom controls adjust the view, nearby organisms respond to a mouse pointer, and ambient motion pauses off-screen. The floating paw opens shortcuts to existing pages. Home section transitions, pointer effects, and ambient animations respect the visitor's reduced-motion preference.

Lazy-loaded pages share a branded loading screen with the original logo, a molecular orbit and an animated paw trail. It appears only while page code is loading, with no artificial delay or simulated progress. The loading animations also respect reduced motion.

Numbered lists, steps, cards and navigation share `SequenceNumber`, with a decorative flowing DNA accent that pauses off-screen and stays static for reduced motion. Scientific citation numbers remain unanimated.

## Responsive layout and recovery

Supporting body copy and captions use shared size tokens. Two-column stories and forms stack at tablet widths before nested process cards become cramped, and report trait groups adapt to their available width. Mobile navigation scrolls on short screens. The floating paw moves to the lower corner on smaller viewports and steps aside while an enquiry form has focus so it does not cover fields or feedback.

Page-level error boundaries catch render and lazy-import failures while retaining site navigation. A root boundary also covers failures in the shared shell. Both show a branded recovery screen with reload and home actions; errors are logged to the browser console without exposing stack traces in the page.

Unknown pages, invalid product/journal slugs and unrecognised nested paths render the branded 404 screen. Existing primary routes, legal notices, detail slugs and explicit legacy aliases remain supported. In-page enquiry links wait for lazy page content to mount before scrolling.

## Security and deployment

The source review and `npm audit` found no known vulnerabilities in the reviewed frontend/dependency snapshot. This does not cover the enquiry backend or production hosting. Use HTTPS, configure appropriate security headers on the host, and enforce server-side validation, request-size limits and abuse protection on the enquiry endpoint. Never place service credentials in `VITE_` variables, which are public client-side configuration.

Direct-path navigation requires the host to serve the SPA entry point. The client can display a 404 screen but cannot set the HTTP response status, especially for hash routes whose fragments are not sent to the server. True HTTP 404 responses require hosting/server routing support.
