# NIT Calicut Cultural Council

A static Astro site for the Council, student groups, cultural achievements, and events.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

To generate a deployable copy, run `npm run build`. The output is in `dist/`. Run `npm run preview` to serve that output locally.

## Update content

| File | Edit |
| --- | --- |
| `src/data/groups.json` | Home Team and Cultural Club profiles |
| `src/data/council.json` | Council member names, roles, and optional portrait paths |
| `src/data/events.json` | Confirmed events shared by the homepage, calendar, and group pages |
| `src/data/featured.json` | Results featured on the homepage, in display order |
| `public/images/` | Crest and profile photography |

An event needs a unique `id`, a `title`, and a `date` in YYYY-MM-DD format. Optional fields are `time` (HH:mm in IST), `venue`, `organizer`, `group` (a group slug), and `link` (an HTTPS event or registration link). The event's group supplies the organizer name when one is omitted. Rebuild after editing the content.

Confirmed future event dates and profiles for Club Mathematica and the Indian Society for Technical Association still need to be supplied. The Dance roster and the Hindi Streetplay profile use the matching, inconsistently titled entries in the home teams Word file. Confirm the Indian Streetplay name before public launch.
