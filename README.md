# Zet.

[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue.svg)](LICENSE)
[![Latest release](https://img.shields.io/github/v/release/loefkoek/zet-chess)](https://github.com/loefkoek/zet-chess/releases/latest)
[![CI](https://github.com/loefkoek/zet-chess/actions/workflows/ci.yml/badge.svg)](https://github.com/loefkoek/zet-chess/actions/workflows/ci.yml)

**Download — full build (with the local AI coach):** [Windows](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-windows-x64.zip) (1.6 GB) · [Linux](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-linux-x64.zip) (1.6 GB)

**Download — lite build (smaller):** [Windows](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-windows-x64-lite.zip) (0.53 GB) · [Linux](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-linux-x64-lite.zip) (0.48 GB) — **the AI coach does not work in the lite build.** The lite build leaves out the local language model, so the coach notes are not rewritten by AI: you see the plain coach notes built from the board and the Stockfish facts. Everything else works the same.

[Website](https://loefkoek.github.io/zet-chess/) · [All releases](https://github.com/loefkoek/zet-chess/releases) · [Report a bug](https://github.com/loefkoek/zet-chess/issues/new/choose)

If Zet is useful to you, a star helps other players find it. ⭐

![Zet — a short tour of the app: a game on the Play tab with move ratings and accuracy, then the Puzzles and Board editor tabs](screenshots/demo.gif)

A calm, local chess studio. Play against **Stockfish 19** at levels **1 to 25**. Level 25 is Stockfish with no strength limit at all. Every move gets a Chess.com-style rating, from Brilliant to Blunder. A local AI coach — a small language model that runs on your own CPU, offline — reads the board and explains every move in plain words, such as "Your knight on b3 is hanging, so Qxb3 wins it. Nd4 was the better move." or "You sacrificed your rook on h5, and it is checkmate!", and the side panel counts your move labels and your **accuracy score**. You can switch the ratings and notes on or off.

On the board you can **right-click a square to mark it red** and **right-drag to draw arrows** (straight, diagonal or a knight's L-shape), just like on Chess.com. The game review starts at the **first move**, shows an **evaluation bar that follows every move** next to the board, an **evaluation graph** across the whole game, **colored arrows** for the best move and the move played, and ends with a written **Coach's review**. The game-over **Match review** only appears when the game is finished.

The interface has a calm premium dark theme: a deep slate background with a soft emerald glow, warm ivory text, the serif **Fraunces** for the wordmark and the big numbers, quiet hairline cards, a soft green action colour and the classic green-and-cream board. Motion is light and quick (a short fade-up on the workspace, a slide on the evaluation bar, a pop on new notes) and the board stays the hero on every screen. Everything that runs during a game is cheap: each move is rated once and cached, the deep analysis only runs while you think, and the local AI model only runs while a review is open, so fast play stays smooth.

The app has three tabs:

- **Play** — a game against Stockfish, with an optional chess clock and all Chess.com time controls.
- **Puzzles** — **100,000 offline puzzles** from the Lichess puzzle database (CC0) with just **five tactic cards**: Forks, Pins, Skewers, Check in 1–4 and Brilliant moves (3,125 puzzles where the winning move is a real piece sacrifice and the game's own Brilliant calculation, on a deep Stockfish 19 search, calls it Brilliant). Every position and endgame is always in the pool; a tactic card adds its puzzles. Pick an **Elo rating** band (or any) and every puzzle move you try gets its move type: the solution move gets the game's own label (Brilliant, Great, Best, Excellent, Good, Tricky or Forced, from the same deep Stockfish search as the game review) and a wrong try is Inaccuracy, Mistake, Miss or Blunder.
- **Board editor** — set up any position: add, move or remove pieces for both sides, change the side to move and castling rights, load or copy a FEN, and play the position against Stockfish.

The interface is in English, runs fully on your own computer and needs no internet connection.

![Zet — Play tab: a game against Stockfish 19 with move ratings, accuracy and the evaluation panel](screenshots/play.png)

![Zet — Puzzles tab: five tactic cards, an Elo selector, puzzle stats and a puzzle on the board](screenshots/puzzles.png)

![Zet — Board editor: set up any position, edit the FEN and play it against Stockfish](screenshots/board-editor.png)

## Ready-made builds

| Platform | Portable folder | Full build | Lite build |
| --- | --- | --- | --- |
| Windows x64 | `Zet.exe` | [`Zet-1.0.0-windows-x64.zip`](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-windows-x64.zip) (1.6 GB) | [`Zet-1.0.0-windows-x64-lite.zip`](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-windows-x64-lite.zip) (0.53 GB) |
| Linux x64 | `Zet` | [`Zet-1.0.0-linux-x64.zip`](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-linux-x64.zip) (1.6 GB) | [`Zet-1.0.0-linux-x64-lite.zip`](https://github.com/loefkoek/zet-chess/releases/latest/download/Zet-1.0.0-linux-x64-lite.zip) (0.48 GB) |

Unzip the archive and start `Zet.exe` (Windows) or `Zet` (Linux). Stockfish 19 for the right platform sits next to it in `resources/engine/`. The **full** build also contains the local coach model in `resources/coach/` (about 1.1 GB, most of the download); it needs about 1.1 GB of extra memory while it runs. The **lite** build leaves the model out, so it is about 1 GB smaller, and **the AI coach does not work**: there is no language model to rewrite the notes, and the coach keeps the plain notes built from the board and the Stockfish facts. Move ratings, the game review, the Brilliant indicator, puzzles and the board editor work the same in both builds. No installation, account or internet connection is needed. The Windows exe is not signed, so Windows SmartScreen may warn on the first start.

## How to play

- **Click or drag** a piece to a legal square. Legal moves show as dots or rings. While you drag, the piece sits right under the mouse pointer, at any window size and in fullscreen.
- **Play as White or Black.** As Black, Stockfish moves first.
- **Level 1–25** is set with the slider, the − and + buttons, or the arrow keys when the slider has focus.
- **Move ratings:** every move is graded as Book, Forced, Brilliant, Great, Best, Excellent, Good, Tricky, Inaccuracy, Mistake, Miss or Blunder. The label and a colored badge appear next to the move in the list and on the board. Use the **Move ratings** switch in the Moves panel to turn labels and badges off or on; the choice is saved on this computer.
- **Brilliant move indicator:** a second switch in the Moves panel, on by default ("Brilliant move indicator"). When it is your turn and the deep analysis sees a sound sacrifice as the best move, the board marks the move in **blue** (both squares and a blue arrow), a blue bar under the board names the move and says in one or two short lines what it wins after the trades or which mate it forces, for example "Brilliant move: Rh8+ — You give up your rook on h8. After …Bxh8 Rxh8+ Kg7 Rxb8, you end up a piece ahead." The bar disappears as soon as you play, and the move then gets its Brilliant badge in the move list. It needs deep analysis (several lines), so it never flashes up on a quick first score. The choice is saved on this computer.
- **Game review message under the board:** during the game review, a clean bar under the board shows the message for the move on the board: the rating badge, the label (for example Best or Blunder), the move number and SAN, and the coach's note for that move, for example "Blunder 1… Qd1# — Checkmate! …". At the start it says where to begin, and while the analysis is still running it says so.
- **Coach notes — after the game:** while you play, the Moves panel on the right shows a rating tag on every move. When the game ends, the local AI coach writes a plain-language note for each of **your** moves in the **Match review** panel, newest first, such as "Your queen on g8 is hanging, so Rxg8 wins it and you lose a queen. Qg7 was better." or "b3 lets Stockfish checkmate you in one move. g3 was better." When a move gives the game away, the note always says why, for example "Ne2 gives the game away: Rd1+ wins your rook on h1. Nf3 was better." or "Bxh1 gives the game away: hxg7 wins your rook on h8. Re8 was better." The AI only runs while a review is on screen (the Match review at the end or the Game review), so the game itself stays fast. The **Your move summary** above the move list counts only your moves by label, for example 15 Book, 2 Brilliant and 1 Blunder. Opponent moves get a rating tag; their notes appear in the Game review.
- **Match review — only at the end:** the **Match review** panel is hidden during the game. When the game ends, it appears under the result card with **Coach's review**: a written summary of your game (accuracy, result, highlight, biggest slip and your move labels) followed by the coach note for each of your moves, newest first.
- **Game review:** when the game ends, choose **Review game**. The review **starts at the beginning of the game** (Start · 0 / N) with the starting position on the board, and the message under the board follows every move you step to; press **→** or **Next** to play through the moves from move 1. The **Game review** panel shows your accuracy and label counts, the **evaluation graph** of the whole game, then the label, the move, who made it and the full coach note for the selected move, for both you and Stockfish. At the bottom is **Coach's review**. Use **←** and **→** (or the four navigation buttons) to step; **Home** jumps to the start, **End** to the final position and **Esc** exits. Click or drag on the evaluation graph, or click a move in the move list, to jump to that move.
- **Evaluation bar and graph in the review:** the vertical bar next to the board shows the evaluation **at the reviewed move**, not the latest score; it flips with the board and shows the score (for example +0.43 or −M1) on the border between White and Black. The graph shows how the game went from White's point of view: the light area is White's advantage, colored dots mark brilliant moves and mistakes, and the white dot marks the move on the board. During the game the bar and the Evaluation panel show the live score.
- **Review arrows:** in the game review the board draws **straight arrows** for the selected move in Chess.com arrow colors. An **orange** arrow marks a best or great move, a **teal** arrow a brilliant move. On an inaccuracy, mistake, miss or blunder the move played gets a **red** arrow and the best move gets an **orange** arrow, and the panel says what the best move was (for example "Orange arrow: the best move, Nc3.").
- **Right-click red squares:** right-click any square on the board to mark it red; right-click it again to clear it. A left-click clears all your marks and arrows.
- **Right-drag arrows:** hold the right mouse button on a square and drag to another square to draw a straight arrow in Chess.com orange. The arrow appears when you release the mouse button, not while you are still dragging. Arrows can be straight, diagonal, or bent in a sharp knight's L-shape for a knight move. Right-dragging the same arrow again removes it, and your arrows clear on a left-click or when the position changes.
- **Chess clock:** the **Clock** panel has an on/off switch and Chess.com-style time controls: Bullet (1 min, 1 | 1, 2 | 1), Blitz (3 min, 3 | 2, 5 min, 5 | 3), Rapid (10 min, 10 | 5, 15 | 10, 30 min) and Classical (30 | 20, 60 min). Each player's time is shown next to the board. The clock starts when the game starts, adds the increment after each move, pauses during the game review and restarts when you change the time control. Running out of time loses the game. The choice is saved on this computer.
- **Accuracy and summary:** the Moves panel shows the accuracy of your moves and a count per label. The Game review panel shows your accuracy as a large number, with the label counts under it. Only your moves count; Stockfish's moves keep their label in the move list, the game review and the board, but never change your accuracy.
- **Undo** takes back your last move and Stockfish's answer. With the clock on, the clocks go back to how they were before those moves.
- **Flip board** only changes the point of view.
- **New game** starts with the chosen color.
- Promotion opens a picker above the promotion file.
- The result card shows checkmate, stalemate, time-out and other draws. **Review game** opens the move-by-move review; **View result** brings the card back.
- **Sound:** moving, capturing, castling, check, promotion and the end of the game each have their own sound. The sounds are made by the app itself, so there are no audio files to load.

## What you see

- Left: opponent, level, strength description, color choice and game buttons.
- Center: the board with coordinates, last move, check highlight, dragged piece, promotion picker, captured pieces and the status bar.
- Right: the evaluation panel (live score during the game, reviewed score during the review), the **Move ratings** switch, your move summary by label and the full move list in SAN with a compact rating badge on every move. After the game ends, the **Match review** panel with the evaluation graph, **Coach's review** and your notes appears here. During the review, the **Game review** panel sits here and the move list becomes clickable.
- On the board: last-move highlight, check highlight, rating badge on the latest move, and your own red squares and arrows from right-click and right-drag. In the game review the board also draws the review arrows (orange, teal and red).
- The latest move gets its rating badge on its destination square on the board.
- A vertical evaluation bar next to the board shows White's advantage against Black, like on Chess.com. It follows the reviewed move during the game review and flips when you flip the board.
- The app scales from a large desktop down to phone width.

## Levels 1–25

Level 1 is really weak. Stockfish is limited to its lowest setting, and **Zet replaces almost every move with a random legal move**. It gives away pieces and misses mates, so a first win comes fast. The higher the level, the smaller that random chance. From level 9 on, Stockfish's own strength limiter does the work.

The Elo shown in the app grows evenly from 200 (level 1) to 3190 (level 24). Stockfish's `UCI_Elo` option cannot go below 1320, so levels 1–9 use Stockfish's weakest limited setting (`UCI_Elo = 1320`) behind the random-move layer. Level 25 removes every limit.

| Level | Elo shown | Stockfish setting | Think time per move |
| --- | --- | --- | --- |
| 1–9 | 200–1240 | `UCI_LimitStrength = true`, `UCI_Elo = 1320`; random-move layer (100% at level 1, falling to 0% at level 9) | 0.30–0.77 s |
| 10–24 | 1370–3190 | `UCI_LimitStrength = true`, `UCI_Elo` 1370–3190 | 0.83–1.65 s |
| 25 | Unrestricted | `UCI_LimitStrength = false`, `Skill Level 20` | 2.4 s |

Level 25 is real, unrestricted Stockfish: no Elo ceiling and no weakened move choice. A level change during a game applies from Stockfish's next move.

The levels are defined in two places that use the same numbers:

- `src/levels.ts` — names, descriptions, Elo and random chance for the interface.
- `server/stockfish.mjs` — the UCI settings and think time for the engine.

The random-move layer runs in `src/ai.ts`.

## Move ratings

The Moves panel has a **Move ratings** switch. It is on by default. When it is on, every move by both players gets a label at once, a colored tag in the move list and a badge on the board for the latest move. The summary only counts the moves of the player. When it is off, no labels, badges, summary or coach notes are shown and no review analysis runs.

| Rating | Meaning |
| --- | --- |
| **Book** | A known opening move from theory. |
| **Forced** | The only legal move. |
| **Brilliant** | A sound piece sacrifice that is the best (or nearly best) move, in a position that was not already won and does not become worse. |
| **Great** | The engine's top choice and the only move that keeps the game on track: the second line is at least 0.12 expected points worse and not already winning. |
| **Best** | The top choice of the engine. A checkmate is always Best. |
| **Excellent** | Almost as good as the best move (up to 0.02 loss). |
| **Good** | A solid move (up to 0.05 loss). |
| **Tricky** | A Good or Inaccurate move that is a check or a playable sacrifice and leaves the opponent a hard answer: only one good reply, or a big gap to the second line. |
| **Inaccuracy** | A small slip (up to 0.10 loss). |
| **Mistake** | A move that clearly worsens the position (up to 0.20 loss), or a larger drop without losing material. |
| **Miss** | A forced mate was not played, the opponent just slipped and the winning position was handed back without losing material, or a bigger win was missed while the move itself won material or kept a winning position. |
| **Blunder** | More than 0.20 loss **and** the move loses material, allows mate or leaves a clearly lost position. Other big drops stay a Mistake. A move that wins material and keeps at least an equal game, or that keeps a winning position without giving material away, is never a Mistake or Blunder (see below). |

The **loss** of a move is the expected points it lost, the same measure Chess.com uses: an 0.02 drop is the line between Excellent and Good, 0.05 between Good and Inaccuracy, 0.10 between Inaccuracy and Mistake and 0.20 between Mistake and Blunder. Expected points come from the engine score with a logistic curve; a forced mate counts as 1 or 0. In a position that is **already completely won** (about +6 or more) that curve flattens out, so on Chess.com even giving away a queen for nothing can count as almost no loss. Zet is stricter there: above +6 the loss is also measured as the part of the advantage that the move throws away. A useless queen sacrifice in a won game therefore counts as a Mistake or a Blunder, never as Excellent. A label only becomes final when the position before and after the move both have a deep analysis.

**Good moves stay good.** A move that wins material and keeps at least an equal game (a free capture, a fork, or a piece left hanging), or that keeps a winning position without giving material away, is never a Mistake or Blunder just because an even better move existed. For such a move the thrown-advantage part is left out and the label comes from the winning chances it really lost: taking a free rook while a queen win was there is Excellent, Good or Inaccuracy while the game is still won, and otherwise a Miss (a bigger win was missed). A capture that only looks free because the pawn or piece is lost again (for example to a pawn that runs to the last rank) is still a Blunder when the game is given away. When a move gives the game away, the coach note names the concrete reason, for example "Bxh1 gives the game away: hxg7 wins your rook on h8. Re8 was better."

How it works:

- Two extra Stockfish processes run at full strength next to the engine that plays the game. They only start when ratings are on.
  - The **deep** lane searches the current position and the one before it for 1.0 s with five lines (MultiPV 5). It only runs while it is the player's turn and starts 280 ms after Stockfish finishes, so it never competes with the opponent's move and does not restart on every engine update.
  - The **fast** lane searches a new position for 100 ms with one line, so a label is ready almost at once. It only runs after the player's moves.
- Checkmate, a forced move and a move in the opening book are labelled immediately without any search. When the played move is one of the five lines of the deep search before it, the score of that line is the score after the move, so the label also appears at once from the same search.
- Only when the played move is outside those lines does the fast lane add its 100 ms score. A label is frozen once the position before and the position after the move both have a deep analysis; a quick first label from the fast lane is provisional and is revised when the deeper result arrives, so a quick guess never sticks to a move.
- Each move is scored by its loss, as explained above: expected points lost, or the thrown-away part of a won position when that is larger. The bands are the same as in the table above.
- Special labels use the move itself: opening-book lines come from `src/opening-book.ts`, forced moves and checkmates from the legal moves, and sacrifices from a static exchange check that only counts legal captures, so pinned pieces do not count as attackers.
- The opening book holds about 13,000 master-game positions: 1.e4, 1.d4, 1.Nf3 and 1.c4, their popular replies and the main lines up to 12 plies deep. It comes from the Lichess masters opening explorer (CC0).
- Results are cached per position, so undo, switching ratings back on and new games that repeat moves do not repeat the analysis.
- Each move's rating and note are memoised on the exact position before, the position after and the analysis line it used. When a new engine result arrives, only the moves that depend on that result are recomputed instead of the whole game, which keeps the interface responsive while you play fast. Position evaluations are also collected in a 110 ms batch before they reach the screen.
- Chess.com's Game Review is the inspiration for these labels. Zet's implementation is independent and may rate a move differently from Chess.com.

## Coach and game review

The coach runs entirely on your computer, offline, in two layers:

- **Facts from the board (`src/coach.ts`).** From the Stockfish scores, the best moves and the position itself, the coach works out what really happened: which piece is hanging and what takes it, which captures, checks, mates, sacrifices, forks and threats are on the board, which move was better and how play would likely go (in SAN). Whether a piece is hanging is checked with the full capture sequence on its square (a static exchange evaluation, `src/review.ts`), so a defended piece that is only attacked by an equal or cheaper piece is never called hanging. Every fact names real pieces and squares, and together they already form a plain-language note that is always available.
- **Local AI model (`server/coach-llm.mjs`).** A small instruction-tuned language model, **Qwen2.5 1.5B Instruct** (GGUF, Q4_K_M quantization, about 1.1 GB), runs on your CPU through node-llama-cpp (llama.cpp) with at most two threads. It starts only when the game is over and a review is open. It gets the move, the material balance and the facts, and rewrites them as two or three short, clean sentences, for example "Your knight on g5 is hanging, so Qxg5 wins it and you lose a knight. Bd3 was the better move.", "You gave up your queen on h7 with 12.Qxh7+, and it is checkmate!" or "Stockfish plays its best move, Nf6. Its knight on f6 attacks your pawn on e4." When the review closes or a new game starts, the model is unloaded again.
- **Checked before shown.** The model may only use the facts it was given. A sentence is thrown away and the plain note stays when it uses jargon ("evaluation", "engine", "line", "theory", "accuracy"...), is longer than three sentences, names a piece or square that is not in the facts, or makes a claim the facts do not back: a piece called hanging, undefended or free (only the exact piece the facts call hanging may be), an attack, a defence, a capture, a sacrifice or a checkmate. Notes are written in the background, one at a time, only for your moves and only while a review is on screen. The first note takes about 10–15 seconds (the model has to load), after that about 2–4 seconds per note on a 4-core CPU with two threads. While the model is writing, and if it is not available, the plain note is shown.
- Stockfish's moves are described too ("Stockfish plays its best move, Nf6. Its knight on f6 attacks your pawn on e4.", "Stockfish slips a little with ..."). The local language model only rewrites the notes for **your** moves; the notes for Stockfish's moves stay plain. This keeps the CPU free during the review and keeps the notes short.
- No data leaves the computer: the model lives in `resources/coach/` in the download and needs no internet connection.
- Examples of the notes: "Your queen on g8 is hanging, so Rxg8 wins it. Qg7 was better.", "You missed checkmate in 1. h3 lets the win slip; Ra8 was checkmate. You are still winning, so stay calm and finish it next time.", "Checkmate! Ra8# takes the rook on a8 and ends the game.", "You missed the chance to win the queen on d5. h3 lets it get away; Nxd5 would have won it.", "You left your knight on f3 hanging, so Qxf3 wins it. d4 was better.", "b3 lets Stockfish checkmate you in one move. g3 was better (play would likely go 1...Qb6 2.h3 Qxb2).", "Nc3 is almost the best move. Your knight takes the centre on c3. h3 was a tiny bit stronger.", "e4 is a normal opening move.", or "You gave up your queen on d1 with Nxe5 and still come out on top (clearly better)."
- Every move gets a note when ratings are on. Special and bad moves get a specific reason with the better move and how play would likely go when the engine gives a line.
- **Coach's review:** a short written summary of your game, shown in the **Match review** panel when the game ends and at the bottom of the **Game review** panel. It tells your accuracy and a grade, the result, the highlight (your best special move, with the coach note for it), the biggest slip (with what went wrong) and a count of your move labels.
- A note is frozen together with its final rating, so its facts do not change while the game continues. The words can still change once: when the local AI model has written its version of the same facts, its sentence replaces the plain note. A provisional note from the fast lane can still be revised when the deep analysis of both positions arrives. Undo keeps the notes for the moves that remain.
- The **Your move summary** above the move list groups your moves by label with a badge and a count, for example 15 Book, 2 Brilliant, 1 Good and 1 Blunder.
- The **Match review** panel is hidden while you play and appears only when the game is over.
- **Review game** starts at the **beginning of the game** (Start · 0 / N) with the starting position on the board. Use **←** and **→** (or the navigation buttons) to step forward from move 1; **Home** returns to the start, **End** jumps to the final position and **Esc** closes the review. The move list highlights the move on the board. Every move, including Stockfish's moves, has a label and a note. The board is read-only during the review.
- **Evaluation in the review:** the bar next to the board and the Evaluation panel show the score of the position at the reviewed move. The graph in the Game review and Match review panels plots the evaluation of every move from White's point of view, marks brilliant moves, mistakes, misses and blunders with colored dots, and lets you click or drag to jump to any move.
- **Arrows in the review:** the board draws an arrow for the selected move using a colored SVG overlay. Every arrow is made of straight lines: a straight shaft for normal moves and a sharp L-shape for knight moves. The colors are the Chess.com arrow colors: orange = best or great move, teal = brilliant move (red = the move played on an inaccuracy, mistake, miss or blunder). On an inaccuracy, mistake, miss or blunder the move played gets a red arrow and the best move gets an orange arrow (only when it differs from the move played). Other labels get no arrow. The note card shows a matching color legend, for example "Red arrow: the move played. Orange arrow: the best move, Nc3."
- **Your own marks:** right-click a square to mark it red (again to clear); right-drag from one square to another to draw an arrow in any direction, including diagonals and a knight's L-shape. Right-dragging to the same target again removes the arrow; a left-click clears all marks and arrows. Your annotations are separate from the review arrows and are cleared when the position changes.

## Accuracy

The accuracy score is a number from 0 to 100. Each of your moves gets a score from its loss (expected points lost, or the thrown-away part of a won position): a move that loses nothing scores 100%, and a move that gives up 10% expected points scores about 64%. The game accuracy is the average over your rated moves. Book and forced moves are left out, so the opening does not inflate the score. Stockfish's moves are never counted, so the score is always about your play.

## Puzzles

The **Puzzles** tab loads an offline pack of **100,000 puzzles** from the Lichess puzzle database (CC0). The pack is ten text files in `public/puzzles/` (about 13 MB) plus the 460 KB `brilliant.txt` for the Brilliant moves card (which adds 2,575 puzzles outside the main pack), and loads in about a second from the local server or from the app folder in the desktop build. Chunks are parsed one by one with a short pause in between, so opening the tab never freezes the interface.

- **Five tactic cards:** Forks, Pins, Skewers, Check in 1–4 and Brilliant moves. Each card is a switch with its puzzle count. Ticking a card adds its puzzles to the pool; unticking it leaves them out.
- **Positions and endgames are always included:** puzzles without any of the five tactic tags (quiet positions, openings, middlegames and endgames) are never filtered out. With all five cards on, the pool is **102,575** puzzles; with all cards off, the 71,441 positions and endgames remain (the 49 removed brilliant puzzles without another tactic tag now count as ordinary positions).
- **Elo rating:** one selector with **Any Elo** and the bands Under 1000, 1000–1399, 1400–1799, 1800–2199 and 2200 and up. Every option shows how many puzzles it holds, the pool and the puzzle card update at once, and the choice is saved on this computer.
- **Solving:** the board flips so you play the side to move after the opponent's first move. Play the winning move. A wrong move is not played; you get a message and can try again. A correct move is answered by the opponent's reply. The puzzle is solved when the line is complete.
- **Move type during puzzles:** every move you try gets its label next to the status bar, with its badge and SAN. The move the puzzle asks for is graded with the game's own calculation (`classifyMove` in `src/review.ts`, on the same deep Stockfish 19 search as the game review: 1.0 s, five lines). A sound sacrifice shows **Brilliant**, a critical only-move **Great**, a hard-to-meet move **Tricky**, a slightly imprecise move **Good**, and only a plain top choice of the engine **Best**; a move is never called Best when the calculation gives it a better or different type. The search for the key move starts as soon as the puzzle appears, so its label is ready before you play it; a move played in the first second keeps the plain **Best** label (or **Brilliant** for the key move of a puzzle from the Brilliant moves card). A correct move also shows its badge on the board. A wrong try is judged from the board: leaving a piece hanging is an **Inaccuracy**, a **Mistake** (up to a pawn) or a **Blunder** (a piece or more), missing a mate in one is a **Miss**, and any other wrong move is an **Inaccuracy**.
- **Brilliant moves card:** the **3,125 brilliant puzzles** where your move is a **real piece sacrifice** — a non-pawn piece is offered on a square where it can be taken — and the move is **Brilliant by the game's own calculation** (`classifyMove` in `src/review.ts`), run on the same deep Stockfish 19 search the game's review uses (1.0 s, five lines). That means: the sacrifice is the engine's **number one move**, it is not a promotion and not made while in check, the position was **not already won** (second line below 0.90), you have at least **0.35 expected points** before the move, and the best line after the sacrifice still gives at least **0.50**. Checkmate, forced moves, pawn moves and free captures never count. The pack keeps the **551** puzzles of the old 627 that pass that check; the other 76 lose their Brilliant tag (62 are only Great on the deep search, 11 are mating moves, 2 are already won and 1 is a book move) and stay in the main pack as ordinary puzzles. **2,576 new puzzles** from the full Lichess database were verified the same way and added, giving **3,127** brilliant puzzles (551 kept + 2,576 new, which is the old 627 + 2,500). A final re-check of the whole pack with the same calculation then found **2** puzzles whose key move was only **Best**: a sacrifice in a position that was already completely winning (the second line stayed at 0.92 and 0.94 expected points). Those 2 were filtered out, so the card holds **3,125** puzzles: **550** from the main pack and **2,575** new ones. The puzzle card shows a **Brilliant** tag, solving counts under **brilliant moves found**, and there is no separate brilliant-finder switch: it is just one of the five cards.
- **Hint** marks the piece to look at. **Show solution** plays the rest of the line. **Next puzzle** picks a random puzzle from the current pool.
- **Stats:** solved, missed, current streak and best streak are kept on this computer, plus **brilliant moves found** (any puzzle where you played a move the game's calculation calls Brilliant, including multi-move lines and puzzles outside the Brilliant moves card; the status line shows "Brilliant! You found the sacrifice."). A retry after a miss still counts as solved, with a streak of one. Showing the solution does not count as solved.

## Board editor

The **Board editor** tab makes any position, for both sides.

- **Add pieces:** pick a white or black piece from the palette, then click one or more squares. The brush stays active until you pick another tool.
- **Remove pieces:** use the **Delete** tool and click a piece, right-click any piece, or drag a piece off the board.
- **Move pieces:** with the **Move** tool, drag a piece to another square, or click it and then click the target square. Dropping a piece on an occupied square replaces that piece.
- **Position settings:** choose the side to move, tick the castling rights (only kings and rooks on their home squares count), and read the FEN. **Copy** copies it. **Load a FEN** sets the board from any FEN; an illegal FEN shows a message instead.
- **Start position**, **Empty board** and **Flip board** reset or turn the setup.
- **Play this position:** pick **Play as White** or **Play as Black** and click the button. The side to move starts; if that is Stockfish, it makes the first move. The game then works as usual, with ratings, the coach, the clock and game review. **New game** returns to the standard start.
- A position needs exactly one king per side, no pawns on the first or last rank, at most 8 pawns per side, no more extra queens, rooks, bishops or knights than missing pawns (each extra piece needs a pawn that promoted), and at most 32 pieces on the board. The side not to move cannot be in check; the side to move may be. These are the rules Stockfish 19 checks before it searches, so a position it would refuse never reaches the engine. Until a position is legal, the editor shows the reason (for example "Too many pieces for White. Each extra queen, rook, bishop or knight needs a missing pawn."), **Play this position** is disabled, and **Load** refuses the FEN with the same message.

## Puzzle data

`public/puzzles/` holds 100,000 puzzles from the Lichess puzzle database (CC0), split into ten chunks of 10,000 lines and a `meta.json`. Each line is `fen|moves|rating|themes`, with the solution in UCI and the original Lichess theme tags. The pack was built on 2026-12-26 with `scripts/build-puzzles.mjs` (`npm run puzzles`), which streams the Lichess database, keeps popular puzzles with a low rating deviation, samples over themes and rating bands, and shuffles them. The in-app categories are defined in `src/puzzle-themes.ts`.

`public/puzzles/brilliant.txt` holds the **3,125 brilliant puzzles** in the same line format, and `meta.json` lists `brilliant` and `brilliantFile`. 550 of them come from the 100,000-puzzle main pack above; the other 2,575 are new puzzles from the full Lichess puzzle database (`https://database.lichess.org/lichess_db_puzzle.csv.zst`) that are not in the main pack, so the pool with every card on holds 102,575 puzzles. The pack was verified on 2026-12-27 by `scripts/build-brilliant.mjs` (`npm run puzzles:brilliant`) with the game's own Brilliant calculation: each static sacrifice candidate (non-pawn piece offered without a capture, no promotion, not in check) is screened with a quick Stockfish 19 search (180 ms, three lines) and then searched deeply (1.0 s, five lines). A puzzle is kept only when `classifyMove` calls the move Brilliant: the sacrifice is the engine's top move, the position is not already completely won, expected points are at least 0.35 before the move and at least 0.50 after, and the move is not a checkmate or a forced move. The old 627 were re-checked first: 551 pass and stay, 76 fail (62 are Great rather than Brilliant on the deep search, 11 are mating moves, 2 are already won and 1 is a book move) and leave the Brilliant card (they stay in the main pack as ordinary puzzles). Then new sacrifice puzzles from the full database were checked until 2,576 passed, giving 3,127 in total (the old 627 plus 2,500). A final re-check of all 3,127 with `classifyMove` on the same deep search then filtered out 2 puzzles whose key move came out Best: both were sacrifices in an already completely winning position (second line 0.92 and 0.94 expected points), leaving 3,125 (550 from the main pack, 2,575 new). The pack has a rating from 607 to 3016 (average 1870). Rebuilding the main pack keeps `brilliant.txt` and its `meta.json` fields.

## Run locally

Requirements: Node.js 20 or newer (developed with Node 24) and npm.

```bash
npm install
npm run assets      # Stockfish 19 for your platform + the coach model (~1.2 GB)
```

The Stockfish binaries and the coach model are not stored in this repository. `npm run assets` downloads them from their official releases (`sf_19` on GitHub and the Qwen GGUF on Hugging Face) and verifies them. Add `-- --no-model` to skip the model; Zet then works with the plain coach notes.

### Browser / local web version

```bash
npm run dev        # Vite on http://localhost:3000 + engine bridge on port 8787
```

Or build first and then start one local server:

```bash
npm run build
npm start          # http://localhost:3000
```

The web version talks to a local Node process that starts Stockfish over a WebSocket (`/engine`). Nothing leaves your computer.

### Desktop app (Electron)

```bash
npm run desktop    # builds the interface and starts Electron locally
```

The Electron main process starts Stockfish directly as a child process and talks to the interface over IPC. The web version and the desktop app use the same engine class (`server/stockfish.mjs`).

Both versions write their coach notes with the same local model: `server/coach-llm.mjs` loads `resources/coach/qwen2.5-1.5b-instruct-q4_k_m.gguf` through node-llama-cpp (CPU only, at most two threads, about 1.1 GB of extra memory while a review is open and unloaded when it closes) and is called over the WebSocket bridge or IPC. The model only runs after the game, while a review is on screen. If the model file is missing, the coach keeps its plain notes.

### Build ready-made builds

```bash
npm run package:win     # release/Zet-win32-x64/Zet.exe
npm run package:linux   # release/Zet-linux-x64/Zet
npm run package         # both
npm run icon            # redraws build/icon.png, build/icon.ico and public/favicon.png
```

The Windows build is a portable folder with `Zet.exe`; no installer or administrator rights are needed.

## Project structure

```text
electron/main.js          Electron main process and IPC
electron/preload.cjs      Safe bridge for the interface
server/stockfish.mjs      UCI driver, level mapping and engine path
server/coach-llm.mjs      Local coach model (node-llama-cpp, Qwen2.5 1.5B Instruct)
server/index.mjs          Static server + WebSocket engine bridge
src/App.tsx               Game state, engine turn, undo, result and sounds
src/components/Board.tsx  Board, dragging, clicking, promotion and animations
src/components/…          Side panels, player rows, evaluation, move list
src/chess-ui.ts           Evaluation, results, captured pieces and notation
src/review.ts             Move-rating bands, sacrifice check, puzzle move labels and special labels
src/brilliant.ts          Brilliant move indicator: finds the sacrifice and explains what it wins
src/puzzle-rating.ts      Move type of a puzzle solution move, from the deep review search
src/coach.ts              Coach facts: plain note per move, prompt for the model and Coach's review summary
src/opening-book.ts       Opening positions used for the Book label (Lichess, CC0)
src/useMoveRatings.ts     Fast and deep review lanes, position caches, ratings and coach notes
src/ai.ts                 Random-move layer for the weakest levels
src/sounds.ts             Synthesized move, capture and game sounds
src/engine.ts             Engine client for Electron (IPC) and browser (WebSocket)
src/levels.ts             Level names, descriptions, Elo and random chance
src/clock.ts              Clock presets, time formatting and time-out result
src/puzzles.ts            Offline puzzle pack loader and pool builder (positions and endgames always in)
src/puzzle-themes.ts      Five puzzle tactics, Elo bands and Lichess theme labels
src/components/PuzzlesTab.tsx   Five tactic cards, Elo selector, solver, move-type verdict and stats
src/components/BoardEditor.tsx  Board editor and position setup
src/position-rules.ts     Position rules shared by the board editor
src/styles.css            All styling and responsive layout
resources/engine/         Stockfish 19 for Windows x64 and Linux x64 (downloaded by npm run assets, not in git)
resources/coach/          Local coach model (Qwen2.5 1.5B Instruct GGUF, Apache-2.0; downloaded by npm run assets, not in git)
public/pieces/            Cburnett chess pieces (by Colin M.L. Burnett)
public/puzzles/           100,000 offline puzzles + 3,125 brilliant puzzles (Lichess, CC0)
scripts/                  Dev server, icon maker, packager and puzzle-pack builders
scripts/fetch-assets.mjs  Downloads Stockfish 19 and the coach model into resources/
scripts/build-brilliant.mjs  Stockfish-verified Brilliant moves pack builder
```

## Technology

- **Interface:** React 19, TypeScript, Vite 8.
- **Chess:** `chess.js` for move generation, check, checkmate, stalemate, repetition, the fifty-move rule and insufficient material.
- **Engine:** official Stockfish 19 builds, driven over UCI. One search thread and 64 MB hash.
- **Desktop:** Electron with `contextIsolation`; the renderer has no Node access.
- **Local:** engine binaries ship inside the app; after installation no network connection is needed.
- **Sound:** Web Audio API synthesis in `src/sounds.ts`; no audio files.
- **Move ratings:** own classification logic in `src/review.ts`, powered by two local Stockfish review lanes (fast: 100 ms, one line; deep: 1.0 s, five lines) and a per-move memo cache in `src/useMoveRatings.ts`. The Puzzles tab asks the deep lane for the move type of the puzzle's next solution move (`src/puzzle-rating.ts`), so a puzzle move gets the same label as in the game review.
- **Brilliant move indicator:** `src/brilliant.ts` reuses the sacrifice check and deep lines of `src/review.ts` to mark the move in blue and explain what the sacrifice wins or mates.
- **Coach and review:** facts from the engine scores, best lines and the board in `src/coach.ts`, with a static exchange evaluation for hanging pieces in `src/review.ts`; the local AI model Qwen2.5 1.5B Instruct (GGUF, Q4_K_M) through node-llama-cpp in `server/coach-llm.mjs` rewrites the notes only while a review is open, with strict checks against invented claims and a fallback to the plain notes. Everything runs offline; no network access.

## Support Zet

Zet is free and has no ads, accounts or paid version. If it helps your chess:

- **Give the repository a star** (top right on GitHub). Stars help other players find Zet.
- **Share it** with a chess friend, your club or your favourite chess community.
- **Report bugs and ideas** in the issues, or send a pull request.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to run the app from source, what to include in a bug report and how to send a change.

## Licenses and credits

- **Zet** (own code): GPL-3.0-or-later. See `LICENSE`.
- **Stockfish 19:** GPL-3.0-or-later, © the Stockfish developers. Source: <https://github.com/official-stockfish/Stockfish>. The full license text is in `resources/engine/Copying.txt`; authors in `resources/engine/AUTHORS`.
- **Chess pieces:** Cburnett by Colin M.L. Burnett, GPLv2-or-later, taken from the Lichess collection (`public/piece/cburnett`).
- **Sounds:** synthesized by Zet; no third-party audio.
- **Opening book:** derived from the Lichess masters opening explorer, CC0 (public domain).
- **Puzzle pack:** 100,000 puzzles from the Lichess puzzle database, CC0 (public domain); the 3,125-puzzle Brilliant moves pack comes from the same database and every move is verified with Stockfish 19 against the game's own Brilliant calculation.
- **Coach model:** Qwen2.5 1.5B Instruct, Apache-2.0, © the Qwen team, Alibaba Cloud (<https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF>). The license text is in `resources/coach/LICENSE-Apache-2.0.txt`.
- **node-llama-cpp and llama.cpp:** MIT, © the node-llama-cpp and ggml authors. Used to run the model locally.
- **Fonts:** Manrope, Fraunces and JetBrains Mono, SIL Open Font License 1.1. The license texts are in `licenses/`.

More details: `THIRD_PARTY_NOTICES.md`.
