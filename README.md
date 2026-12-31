# Archive 2026

A personal archive of what I have done in tech during 2026. This website is a place to collect projects, experiments, milestones, and things I have learned throughout the year.

## Built with

- React
- Vite
- Tailwind CSS v4
- Lucide React

## Archive content

Edit [`src/data/archive_2026.json`](src/data/archive_2026.json) to update the stats, milestones, graveyard, and 2027 goals. Each milestone needs `id`, `title`, `date`, `category`, `status`, `summary`, `stack`, `friction`, and `link`. Categories are `Local-First AI`, `Hardware`, and `Data & Research`; statuses are `Shipped`, `WIP`, and `Research`.

## Getting started

The website uses Node.js and npm. A project-local Python virtual environment is also available in `.venv`.

Install [Node.js](https://nodejs.org/) 20.19.0 or newer, then install the locked dependencies:

```bash
npm ci
```

To activate the Python environment in PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

In Command Prompt, activate it with:

```bat
.venv\Scripts\activate.bat
```

The `.venv` directory is local to your machine and is excluded from Git.

Start the local development server:

```bash
npm run dev
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## About this archive

This is a work in progress. I will add to it as the year goes on, capturing the projects and moments that make up my 2026 in tech.