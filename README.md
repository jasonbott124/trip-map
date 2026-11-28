# Trip Map

Interactive map of our trips. Static site — no build step.

## Add / edit a trip
Edit `trips.js`. Each trip has a type, color, and ordered stops (name, lat/lng, date, photos).

## Add photos
1. Put images in `photos/<trip-id>/` (resize to ~1600px wide first so the site stays fast).
2. Reference them on a stop: `{ src: "photos/<trip-id>/file.jpg", caption: "..." }`

## Publish on GitHub Pages
1. Create a repo (e.g. `trips`) and upload these files to the root.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Live at `https://<username>.github.io/<repo>/` in ~1 minute.
