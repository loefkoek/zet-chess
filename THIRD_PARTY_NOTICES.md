# Third-party notices

Zet bundles or uses the following third-party works.

## Stockfish 19

- Project: <https://github.com/official-stockfish/Stockfish>
- Release used: `sf_19`, official universal x86-64 builds for Windows and Linux.
- License: GNU General Public License v3.0 or later (GPL-3.0-or-later).
- Copyright: the Stockfish developers.
- Full license text: `resources/engine/Copying.txt`.
- Authors: `resources/engine/AUTHORS`.

The bundled Stockfish binaries are unmodified official release binaries.

## Coach language model — Qwen2.5 1.5B Instruct (GGUF)

- Project: Qwen2.5, <https://github.com/QwenLM/Qwen2.5>.
- Model: `qwen2.5-1.5b-instruct-q4_k_m.gguf` (Q4_K_M quantization) from <https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF>.
- License: Apache License 2.0, <https://www.apache.org/licenses/LICENSE-2.0>.
- Copyright: the Qwen team, Alibaba Cloud.
- Full license text: `resources/coach/LICENSE-Apache-2.0.txt`.

The model file in `resources/coach/` is unmodified. Zet runs it locally on the CPU with node-llama-cpp; nothing is sent over the network.

## node-llama-cpp and llama.cpp

- node-llama-cpp: <https://github.com/withcatai/node-llama-cpp>, MIT license, © the node-llama-cpp authors. Bundled in the packaged app under `resources/app/node_modules/node-llama-cpp`, with its runtime dependencies (each with its own license file) and the prebuilt llama.cpp libraries of `@node-llama-cpp/win-x64` (Windows) or `@node-llama-cpp/linux-x64` (Linux).
- llama.cpp: <https://github.com/ggml-org/llama.cpp>, MIT license, © the ggml authors. Its prebuilt libraries are part of the `@node-llama-cpp/*` packages.

## Chess pieces — Cburnett

- Author: Colin M.L. Burnett (<https://en.wikipedia.org/wiki/User:Cburnett>).
- Source: Lichess piece collection, `public/piece/cburnett` in <https://github.com/lichess-org/lila>.
- License: GNU General Public License v2.0 or later (GPLv2+), <https://www.gnu.org/licenses/gpl-2.0.txt>.

The twelve SVG piece files in `public/pieces/` are the unmodified Cburnett set from Lichess. GPLv2-or-later is compatible with the GPL-3.0-or-later license of this project.

## Opening book data — Lichess

- Source: Lichess opening explorer, masters database, <https://explorer.lichess.ovh> and <https://lichess.org/development>.
- Publisher: Lichess (liaison@lichess.org).
- License: Creative Commons Zero 1.0 Universal (CC0-1.0), public domain dedication, <https://creativecommons.org/publicdomain/zero/1.0/>.

The list of opening positions in `src/opening-book.ts` was generated on 2026-12-26 from move statistics of the Lichess masters database. Only established moves that meet frequency thresholds were kept.

## Puzzle data — Lichess

- Source: Lichess puzzle database, <https://database.lichess.org/#puzzles> and <https://github.com/lichess-org/lila>.
- Publisher: Lichess (liaison@lichess.org).
- License: Creative Commons Zero 1.0 Universal (CC0-1.0), public domain dedication, <https://creativecommons.org/publicdomain/zero/1.0/>.

The offline puzzle pack in `public/puzzles/` holds 100,000 puzzles from the Lichess puzzle database. They were selected on 2026-12-26 by `scripts/build-puzzles.mjs` from popular, low-deviation puzzles, spread over themes and rating bands. Each record keeps the FEN, the solution moves in UCI, the puzzle rating and the Lichess theme tags.

`public/puzzles/brilliant.txt` holds 627 puzzles from the same Lichess puzzle database (CC0): a subset selected on 2026-12-26 by `scripts/build-brilliant.mjs`, which used Stockfish 19 as a build-time check. Stockfish was only a tool to verify the moves during the build; no Stockfish code or data is part of the puzzle files.

## Sounds

All move, capture, castling, check, promotion and game-end sounds are synthesized at runtime with the Web Audio API in `src/sounds.ts`. No third-party audio files are bundled.

## Fonts

All three fonts are distributed under the SIL Open Font License, Version 1.1. Full license texts are in `licenses/`.

| Font | Copyright | Source |
| --- | --- | --- |
| Manrope | 2018 The Manrope Project Authors | <https://github.com/googlefonts/manrope> |
| Fraunces | 2018 The Fraunces Project Authors | <https://github.com/undercasetype/Fraunces> |
| JetBrains Mono | 2020 The JetBrains Mono Project Authors | <https://github.com/JetBrains/JetBrainsMono> |

The WOFF2 files are bundled through Fontsource (`@fontsource-variable/*`). The interface loads Manrope and JetBrains Mono; Fraunces is still listed in `package.json` but is no longer used by the interface.

## JavaScript packages

| Package | License | Use |
| --- | --- | --- |
| Electron | MIT | Desktop shell |
| React, React DOM | MIT | Interface |
| chess.js | BSD-2-Clause | Chess rules and move generation |
| lucide-react | ISC | Interface icons |
| ws | MIT | Local WebSocket engine bridge |
| Vite | MIT | Build tool |
| TypeScript | Apache-2.0 | Type checking |
| @electron/packager | BSD-2-Clause | Desktop packaging |
| sharp | Apache-2.0 | Icon rendering |
| png-to-ico | MIT | Windows icon generation |
| resedit | MIT | Windows executable metadata (used by @electron/packager) |
| node-llama-cpp | MIT | Runs the local coach model (llama.cpp bindings) |
| llama.cpp (prebuilt libraries) | MIT | Inference of the local coach model |

These packages are not modified. Their license files are available in their respective npm packages.
