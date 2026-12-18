# Basic CRM

A minimal, zero-dependency contact manager. Add, edit, search, and delete
contacts — all stored locally in your browser via `localStorage`. No build
step, no server, no accounts.

## Features

- Add contacts with name, email, phone, company, status, and notes
- Edit and delete existing contacts
- Live search across name, email, and company
- Status labels (Lead / Prospect / Customer / Inactive)
- Data persists in the browser (`localStorage`) — nothing leaves your machine

## Run it

Just open `index.html` in any modern browser. That's it.

```
basic-crm/
├── index.html   # markup
├── styles.css   # styling
├── app.js       # logic + storage
└── README.md
```

## Notes

- Data is per-browser and per-device; there is no sync or backend.
- Clearing your browser storage removes all contacts.

## License

MIT
