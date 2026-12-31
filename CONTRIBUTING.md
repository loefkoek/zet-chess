# Contributing to Zet

Thanks for your interest in Zet. Bug reports, ideas, documentation fixes and code changes are welcome.

## Reporting a bug

Open an issue with the bug report form and include:

- your operating system and version;
- the Zet version (for example `1.0.0`) and how you ran it: the packaged app or `npm run dev`;
- what you did, what you expected and what happened;
- the FEN or the moves of the game when the bug is about a position, a rating or a coach note;
- a screenshot or short video when the problem is visual.

## Making a change

1. Open an issue first for larger changes, so the approach can be discussed.
2. Fork the repository and create a branch.
3. Install Node.js 20 or newer, then:

   ```bash
   npm install
   npm run assets        # Stockfish 19 + coach model (~1.2 GB, not stored in git)
   npm run dev           # or: npm run desktop
   ```

4. Make your change. Keep the interface text in English and keep everything working offline.
5. Run `npm run build` (type check + production build). It must pass without errors.
6. Open a pull request that explains what changed and why. Add a screenshot for interface changes.

Do not commit the files that `npm run assets` downloads (`resources/coach/*.gguf`, `resources/engine/linux/stockfish`, `resources/engine/windows/stockfish.exe`), `node_modules/`, `dist/` or `release/`.

## Code layout

- `src/` — React interface, move ratings, puzzles and coach facts.
- `server/` — local engine bridge, Stockfish driver and the coach language model.
- `electron/` — desktop shell.
- `scripts/` — development server, packaging, puzzle builders and the asset downloader.
- `public/` — chess pieces and the offline puzzle pack.

## License

Zet is released under the GNU General Public License v3.0 or later. By sending a pull request you agree that your contribution is licensed under the same license.
