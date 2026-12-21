# The Sound of Time

- Start in [app/README.md](app/README.md) for React or [README.md](README.md) for the analysis. [CLAUDE.md](CLAUDE.md) records data sources, conventions and notebook regeneration.
- Run `npm --prefix app test` from the root for the offline data and hook tests. Node alone is enough. For UI changes also run `npm --prefix app run build` with installed packages. Fresh setup uses `cd app && npm ci --ignore-scripts` with the committed lockfile.
- Python owns the numbers. Edit `analysis/common.py` or `scripts/export_app_data.py` and regenerate `app/public/data/` for intentional data changes only. Keep raw data out of Git. Edit the notebook builder for notebook changes.
- For UI changes also run `./scripts/check-browser` from the root. It checks a fresh temporary build offline with mock players. See [app/README.md](app/README.md) for browser setup and the extended scroll checks. Player and gesture changes also need a real iOS Safari check. Report any missing device coverage.
- A push to `main` or manual dispatch can publish Pages. Keep local checks separate from publishing.
