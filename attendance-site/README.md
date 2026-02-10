# University Attendance (static)

Simple static attendance site. Files created:

- `index.html` — UI
- `styles.css` — styles
- `script.js` — client logic (loads `data/students.json`)
- `data/students.json` — sample student list

Run locally (from project root or `attendance-site`):

```bash
cd attendance-site
python -m http.server 8000
# open http://localhost:8000 in a browser
```

Notes:
- Attendance is saved in the browser `localStorage` (key `attendance-v1`).
- Use Export CSV to download the current attendance.
