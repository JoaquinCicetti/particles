# Growcast landing (original standalone version)

The marketing site for [Growcast](https://growcast.io): monitoreo, control y
trazabilidad for agroindustrial operations such as grow rooms, grain silos and
curing chambers.

## See it live

**[growcast.io](https://growcast.io)**

The site kept evolving after this repo: it now lives in Growcast's private
product repository, where it gained prerendered pages per language and new
content. This repo is the earlier standalone version and is no longer updated.
For the current site, use the link above.

## What is here

- **Home**: a scroll-driven 3D story built with React Three Fiber, where
  particle streams carry the narrative through five acts.
- **Hardware**: the device families, shown as 3D models behind liquid-glass
  panes, with their spec table.
- **Software**: working mocks of the app's dashboards, automation rule editor,
  planning and analytics.
- **Solutions**: one page per kind of operation, each with a sample report.
- **Blog**: notes with live charts and automation diagrams.
- **Designer**: a 3D editor to lay out a room, a silo or a curing chamber,
  place equipment and sensors in it, and ask for a quote.
- FAQ, resources, contact and legal pages, in Spanish, English and Portuguese,
  with a dark and a light theme.

## Stack

- [Vite](https://vite.dev), React 19, TypeScript
- [three](https://threejs.org) with
  [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber),
  [drei](https://github.com/pmndrs/drei) and
  [postprocessing](https://github.com/pmndrs/react-postprocessing)
- [React Router](https://reactrouter.com) with lazy routes from a single entry
- Tailwind CSS and Radix primitives
- [react-intl](https://formatjs.github.io/docs/react-intl) for the three languages
- [ECharts](https://echarts.apache.org) for charts and
  [React Flow](https://reactflow.dev) for automation diagrams
- [zustand](https://github.com/pmndrs/zustand) for the designer's state

## Run it locally

```sh
pnpm install
pnpm dev
```

`pnpm build` type-checks and writes a static site to `dist/`.

## Structure

```
src/
  router.tsx     the routes, each one a lazy chunk
  home/, scene/  the home page and its 3D scroll story
  hardware/      the hardware page and device models
  software/      the software page and its app mocks
  pages/         solutions, FAQ, resources, contact
  blog/          the notes and their figures
  designer/      the 3D quoting designer
  site/          the shared page shell, nav, menu and footer
  i18n/          the strings in es, en and pt
  ui/            shared pieces: reports, automation diagrams
docs/            the product manual the copy is drawn from
design-system/   tokens and component references
```
