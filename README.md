# Dock Navigation UI Upgrade

Runnable HTML/CSS/JavaScript reconstruction of the uploaded 13.8-second video.

## Visible design recreated
- Heading: DOCK NAVIGATION UI UPGRADE
- Subtitle: HTML | CSS
- BASIC DOCK UI: white rounded floating dock with six icons — Home, Search, Create, Favorites, Profile, Settings.
- PREMIUM DOCK UI: similar floating dock with brighter blue active state, subtle shadow and tooltip labels.
- Footer: Follow For More UI Inspiration.

## Interactions
- Click any icon in either dock to change its active state.
- Premium dock shows a tooltip label on hover, keyboard focus and selection.
- Status text reports which dock item was selected.
- Keyboard focus indicators are included.

## Run locally
No dependencies or build step needed:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000

## Source extraction note
The video includes code panels, but the code text is too small to reliably transcribe line by line. This project recreates the visible UI and interaction behavior; it is not a byte-for-byte copy of the original source. The icons are inline SVGs and the implementation is self-contained.
