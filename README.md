# Bill Splitter

Split a shared bill unevenly among named people.

## Project structure

```
.
├── index.html
├── css/
│   ├── reset.css     # base reset
│   └── style.css     # app styling
├── js/
│   └── script.js     # app logic
├── package.json
├── LICENSE
└── .github/workflows/ci.yml
```

## Run it

No build step required — just open `index.html` in any browser. Or serve it locally:

```bash
npm start
```

## Validate

```bash
npm run validate
```

Runs automatically on every push via GitHub Actions (see `.github/workflows/ci.yml`).

## Stack

Vanilla HTML, CSS, and JavaScript.

## License

MIT — see [LICENSE](LICENSE).
