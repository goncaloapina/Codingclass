# ESCP Business School Thesis Supervisor Matcher

A simple web app that suggests 3 potential ESCP thesis supervisors based on:
- Thesis topic text
- Optional preferred campus

Matching is done with a lightweight scoring heuristic over faculty profile descriptions and publication topic keywords.

## Run locally

Because this is a static app, you can run it with any local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Select the repo.
4. Use default settings; `netlify.toml` already sets `publish = "."`.
5. Deploy.

You can optionally connect a custom domain after deployment.

## Notes

- Faculty entries in `script.js` are seed examples and should be validated/extended using current official ESCP public profiles and publication records.
- The confidence level is an internal heuristic (`High`, `Medium`, `Low`) based on keyword overlap + optional campus boost.
