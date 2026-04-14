# Campaign Dashboard

A lightweight internal tool to manage influencer campaigns using a simple and scalable workflow (Prospecto → Contactado → Confirmado → Publicado).

---

## What It Does

- Displays a table of influencers with key metrics
- Allows filtering by category and platform
- Supports inline status updates per influencer (via dropdown)
- Includes a form to add new influencers

---

## Tech Stack

| Layer       | Choice                        |
|-------------|-------------------------------|
| Framework   | React 19 + Vite               |
| Styling     | Tailwind CSS v3               |
| State       | React `useState` (no library) |
| Data        | Local JSON file               |
| Backend     | None                          |

---

## Features

- **Influencer table** — Displays: name, Instagram URL, followers, engagement rate, category, and status
- **Category filter** — Filters the table in real time
- **Platform filter** — Scoped to Instagram (extensible)
- **Status management** — Each row has a `<select>` dropdown with four stages:
  - `Prospecto` → `Contactado` → `Confirmado` → `Publicado`
- **Add influencer form** — Collapsible form with fields: name, Instagram URL, and category

---

## Data Preparation

- Original dataset was provided as CSV
- Converted to JSON for frontend usage
- Fixed a typo in `engagement_rate` field (originally `engagment_rate`)
- Data is loaded locally and extended in memory

---


## Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| State centralized in `App.jsx` | Single source of truth; avoids prop drilling complexity |
| `status` field not in original dataset | Injected in memory at initialization; JSON file is untouched |
| `id` generated via `crypto.randomUUID()` | Guarantees uniqueness for both initial data and new entries |
| Filtering done inline (no `useMemo`) | Dataset is small; simplicity preferred over premature optimization |
| No external state library | Overkill for this scope; plain `useState` is sufficient |
| `<details>` for the form | Keeps the form hidden until needed, without extra state |

---

## Project Structure

```
src/
├── components/
│   ├── AddInfluencerForm.jsx   # Collapsible form to add influencers
│   ├── Filters.jsx             # Category and platform filter selects
│   └── InfluencerTable.jsx     # Table with inline status editing
├── data/
│   └── influencers.json        # Source dataset (untouched)
└── App.jsx                     # State management and layout
```

---

## Running Locally

```bash
# 1. Clone the repository
git clone <repo-url>
cd campaign-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

> Requires Node.js 18+.

---

## Possible Future Improvements

- **Persist state** — Save influencer data to `localStorage` or a backend API
- **Search by name** — Add a text input for searching influencers by name
- **Sort columns** — Allow sorting by followers or engagement rate
- **Export to CSV** — Let users download the current filtered view
- **Multi-platform support** — Extend the platform filter to TikTok, YouTube, etc.
- **Bulk status update** — Select multiple rows and update their status at once
- **Pagination** — Useful once the dataset grows beyond ~50 entries
