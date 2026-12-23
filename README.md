<p align="center"><img src="docs/banner.svg" alt="HUB4LCA Platform" width="100%"></p>

<p align="center"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"> <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white" alt="React"> <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"> <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind"></p>

<p align="center">
<img src="docs/media/urbem-deutsch-architect.png" width="80%" alt="Running locally" title="Running locally">
<br><sub>Running locally</sub></p>

## At a glance

```mermaid
flowchart LR
n0["Choose region"] --> n1["Settlement type"]
n1["Settlement type"] --> n2["Building type"]
n2["Building type"] --> n3["Scorecard"]
classDef s fill:#eef2ff,stroke:#6366f1,stroke-width:2px,color:#111827
class n0,n1,n2,n3 s
```

**A web front end for browsing energy and life-cycle scorecards of German building types.**

## Stack

React, TypeScript, Vite, Tailwind, shadcn-ui. First scaffold made with Lovable.

## Run it

```bash
npm install
npm run dev
```

## Related

- [website-design](https://github.com/Sushruths04/website-design): design studies for the same platform

---

The earlier, longer notes are kept in [docs/README_original.md](docs/README_original.md).
