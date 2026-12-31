/**
 * Opening book for the move review.
 *
 * Each line is the SAN move sequence of a position that is reached often in
 * master games. A move is labelled "Book" when the game so far matches one
 * of these positions. The list was generated from the Lichess opening explorer
 * (masters database, https://explorer.lichess.ovh) on 2026-12-26. Lichess
 * opening data is released under CC0 (public domain dedication).
 *
 * Only established moves are included: the four main first moves (1.e4, 1.d4,
 * 1.Nf3, 1.c4), popular replies and the main lines up to 12 plies deep.
 */
const OPENING_POSITIONS = `
Nf3
Nf3 Nf6
Nf3 Nf6 b3
Nf3 Nf6 b3 c5
Nf3 Nf6 b3 c5 Bb2
Nf3 Nf6 b3 c5 Bb2 Nc6
Nf3 Nf6 b3 c5 Bb2 b6
Nf3 Nf6 b3 c5 Bb2 d5
Nf3 Nf6 b3 c5 Bb2 e6
Nf3 Nf6 b3 c5 Bb2 g6
Nf3 Nf6 b3 c5 c4
Nf3 Nf6 b3 c5 c4 Nc6
Nf3 Nf6 b3 c5 c4 b6
Nf3 Nf6 b3 c5 c4 d5
Nf3 Nf6 b3 c5 c4 e6
Nf3 Nf6 b3 c5 c4 g6
Nf3 Nf6 b3 c5 e3
Nf3 Nf6 b3 c5 e3 Nc6
Nf3 Nf6 b3 c5 e3 b6
Nf3 Nf6 b3 c5 e3 d5
Nf3 Nf6 b3 c5 e3 e6
Nf3 Nf6 b3 c5 e3 g6
Nf3 Nf6 b3 d5
Nf3 Nf6 b3 d5 Bb2
Nf3 Nf6 b3 d5 Bb2 Bf5
Nf3 Nf6 b3 d5 Bb2 Bg4
Nf3 Nf6 b3 d5 Bb2 c5
Nf3 Nf6 b3 d5 Bb2 e6
Nf3 Nf6 b3 d5 Bb2 g6
Nf3 Nf6 b3 d5 e3
Nf3 Nf6 b3 d5 e3 Bf5
Nf3 Nf6 b3 d5 e3 Bg4
Nf3 Nf6 b3 d5 e3 c5
Nf3 Nf6 b3 d5 e3 e6
Nf3 Nf6 b3 d5 e3 g6
Nf3 Nf6 b3 d5 g3
Nf3 Nf6 b3 d5 g3 Bf5
Nf3 Nf6 b3 d5 g3 Bg4
Nf3 Nf6 b3 d5 g3 c5
Nf3 Nf6 b3 d5 g3 e6
Nf3 Nf6 b3 d5 g3 g6
Nf3 Nf6 b3 d6
Nf3 Nf6 b3 d6 Bb2
Nf3 Nf6 b3 d6 Bb2 Nbd7
Nf3 Nf6 b3 d6 Bb2 e5
Nf3 Nf6 b3 d6 Bb2 g6
Nf3 Nf6 b3 d6 c4
Nf3 Nf6 b3 d6 d4
Nf3 Nf6 b3 d6 d4 Bg4
Nf3 Nf6 b3 d6 d4 Nbd7
Nf3 Nf6 b3 d6 d4 c5
Nf3 Nf6 b3 d6 d4 c6
Nf3 Nf6 b3 d6 d4 g6
Nf3 Nf6 b3 d6 g3
Nf3 Nf6 b3 e6
Nf3 Nf6 b3 e6 Bb2
Nf3 Nf6 b3 e6 Bb2 Be7
Nf3 Nf6 b3 e6 Bb2 b6
Nf3 Nf6 b3 e6 Bb2 c5
Nf3 Nf6 b3 e6 Bb2 d5
Nf3 Nf6 b3 e6 c4
Nf3 Nf6 b3 e6 e3
Nf3 Nf6 b3 e6 g3
Nf3 Nf6 b3 g6
Nf3 Nf6 b3 g6 Bb2
Nf3 Nf6 b3 g6 Bb2 Bg7
Nf3 Nf6 c4
Nf3 Nf6 c4 b6
Nf3 Nf6 c4 b6 Nc3
Nf3 Nf6 c4 b6 Nc3 Bb7
Nf3 Nf6 c4 b6 Nc3 c5
Nf3 Nf6 c4 b6 Nc3 e6
Nf3 Nf6 c4 b6 d4
Nf3 Nf6 c4 b6 d4 Bb7
Nf3 Nf6 c4 b6 d4 e6
Nf3 Nf6 c4 b6 g3
Nf3 Nf6 c4 b6 g3 Bb7
Nf3 Nf6 c4 b6 g3 c5
Nf3 Nf6 c4 b6 g3 e6
Nf3 Nf6 c4 c5
Nf3 Nf6 c4 c5 Nc3
Nf3 Nf6 c4 c5 Nc3 Nc6
Nf3 Nf6 c4 c5 Nc3 b6
Nf3 Nf6 c4 c5 Nc3 d5
Nf3 Nf6 c4 c5 Nc3 e6
Nf3 Nf6 c4 c5 Nc3 g6
Nf3 Nf6 c4 c5 b3
Nf3 Nf6 c4 c5 b3 Nc6
Nf3 Nf6 c4 c5 b3 b6
Nf3 Nf6 c4 c5 b3 d5
Nf3 Nf6 c4 c5 b3 e6
Nf3 Nf6 c4 c5 b3 g6
Nf3 Nf6 c4 c5 d4
Nf3 Nf6 c4 c5 d4 cxd4
Nf3 Nf6 c4 c5 d4 e6
Nf3 Nf6 c4 c5 d4 g6
Nf3 Nf6 c4 c5 e3
Nf3 Nf6 c4 c5 e3 Nc6
Nf3 Nf6 c4 c5 e3 b6
Nf3 Nf6 c4 c5 e3 d5
Nf3 Nf6 c4 c5 e3 e6
Nf3 Nf6 c4 c5 e3 g6
Nf3 Nf6 c4 c5 g3
Nf3 Nf6 c4 c5 g3 Nc6
Nf3 Nf6 c4 c5 g3 b6
Nf3 Nf6 c4 c5 g3 d5
Nf3 Nf6 c4 c5 g3 e6
Nf3 Nf6 c4 c5 g3 g6
Nf3 Nf6 c4 c6
Nf3 Nf6 c4 c6 Nc3
Nf3 Nf6 c4 c6 Nc3 d5
Nf3 Nf6 c4 c6 Nc3 d6
Nf3 Nf6 c4 c6 b3
Nf3 Nf6 c4 c6 b3 d5
Nf3 Nf6 c4 c6 b3 d6
Nf3 Nf6 c4 c6 b3 g6
Nf3 Nf6 c4 c6 d4
Nf3 Nf6 c4 c6 d4 b5
Nf3 Nf6 c4 c6 d4 d5
Nf3 Nf6 c4 c6 d4 d6
Nf3 Nf6 c4 c6 d4 g6
Nf3 Nf6 c4 c6 e3
Nf3 Nf6 c4 c6 e3 d5
Nf3 Nf6 c4 c6 e3 g6
Nf3 Nf6 c4 c6 g3
Nf3 Nf6 c4 c6 g3 d5
Nf3 Nf6 c4 c6 g3 d6
Nf3 Nf6 c4 c6 g3 g6
Nf3 Nf6 c4 e6
Nf3 Nf6 c4 e6 Nc3
Nf3 Nf6 c4 e6 Nc3 Bb4
Nf3 Nf6 c4 e6 Nc3 b6
Nf3 Nf6 c4 e6 Nc3 c5
Nf3 Nf6 c4 e6 Nc3 d5
Nf3 Nf6 c4 e6 b3
Nf3 Nf6 c4 e6 b3 Be7
Nf3 Nf6 c4 e6 b3 b6
Nf3 Nf6 c4 e6 b3 c5
Nf3 Nf6 c4 e6 b3 d5
Nf3 Nf6 c4 e6 d4
Nf3 Nf6 c4 e6 d4 Bb4+
Nf3 Nf6 c4 e6 d4 b6
Nf3 Nf6 c4 e6 d4 c5
Nf3 Nf6 c4 e6 d4 d5
Nf3 Nf6 c4 e6 e3
Nf3 Nf6 c4 e6 e3 Be7
Nf3 Nf6 c4 e6 e3 b6
Nf3 Nf6 c4 e6 e3 c5
Nf3 Nf6 c4 e6 e3 d5
Nf3 Nf6 c4 e6 g3
Nf3 Nf6 c4 e6 g3 Be7
Nf3 Nf6 c4 e6 g3 a6
Nf3 Nf6 c4 e6 g3 b6
Nf3 Nf6 c4 e6 g3 c5
Nf3 Nf6 c4 e6 g3 d5
Nf3 Nf6 c4 g6
Nf3 Nf6 c4 g6 Nc3
Nf3 Nf6 c4 g6 Nc3 Bg7
Nf3 Nf6 c4 g6 Nc3 c5
Nf3 Nf6 c4 g6 Nc3 d5
Nf3 Nf6 c4 g6 b3
Nf3 Nf6 c4 g6 b3 Bg7
Nf3 Nf6 c4 g6 b3 d6
Nf3 Nf6 c4 g6 b4
Nf3 Nf6 c4 g6 b4 Bg7
Nf3 Nf6 c4 g6 b4 a5
Nf3 Nf6 c4 g6 d4
Nf3 Nf6 c4 g6 d4 Bg7
Nf3 Nf6 c4 g6 d4 c5
Nf3 Nf6 c4 g6 g3
Nf3 Nf6 c4 g6 g3 Bg7
Nf3 Nf6 c4 g6 g3 c5
Nf3 Nf6 c4 g6 g3 c6
Nf3 Nf6 d4
Nf3 Nf6 d4 c5
Nf3 Nf6 d4 c5 c3
Nf3 Nf6 d4 c5 c3 b6
Nf3 Nf6 d4 c5 c3 cxd4
Nf3 Nf6 d4 c5 c3 d5
Nf3 Nf6 d4 c5 c3 e6
Nf3 Nf6 d4 c5 c3 g6
Nf3 Nf6 d4 c5 c4
Nf3 Nf6 d4 c5 c4 cxd4
Nf3 Nf6 d4 c5 c4 e6
Nf3 Nf6 d4 c5 c4 g6
Nf3 Nf6 d4 c5 d5
Nf3 Nf6 d4 c5 d5 b5
Nf3 Nf6 d4 c5 d5 d6
Nf3 Nf6 d4 c5 d5 e6
Nf3 Nf6 d4 c5 d5 g6
Nf3 Nf6 d4 c5 e3
Nf3 Nf6 d4 c5 e3 b6
Nf3 Nf6 d4 c5 e3 cxd4
Nf3 Nf6 d4 c5 e3 d5
Nf3 Nf6 d4 c5 e3 e6
Nf3 Nf6 d4 c5 e3 g6
Nf3 Nf6 d4 c5 g3
Nf3 Nf6 d4 c5 g3 b6
Nf3 Nf6 d4 c5 g3 cxd4
Nf3 Nf6 d4 c5 g3 d5
Nf3 Nf6 d4 c5 g3 e6
Nf3 Nf6 d4 c5 g3 g6
Nf3 Nf6 d4 d5
Nf3 Nf6 d4 d5 Bf4
Nf3 Nf6 d4 d5 Bf4 Bf5
Nf3 Nf6 d4 d5 Bf4 c5
Nf3 Nf6 d4 d5 Bf4 c6
Nf3 Nf6 d4 d5 Bf4 e6
Nf3 Nf6 d4 d5 Bf4 g6
Nf3 Nf6 d4 d5 Bg5
Nf3 Nf6 d4 d5 Bg5 Nbd7
Nf3 Nf6 d4 d5 Bg5 Ne4
Nf3 Nf6 d4 d5 Bg5 c5
Nf3 Nf6 d4 d5 Bg5 c6
Nf3 Nf6 d4 d5 Bg5 e6
Nf3 Nf6 d4 d5 c4
Nf3 Nf6 d4 d5 c4 c6
Nf3 Nf6 d4 d5 c4 dxc4
Nf3 Nf6 d4 d5 c4 e6
Nf3 Nf6 d4 d5 e3
Nf3 Nf6 d4 d5 e3 Bf5
Nf3 Nf6 d4 d5 e3 c5
Nf3 Nf6 d4 d5 e3 c6
Nf3 Nf6 d4 d5 e3 e6
Nf3 Nf6 d4 d5 e3 g6
Nf3 Nf6 d4 d5 g3
Nf3 Nf6 d4 d5 g3 Bf5
Nf3 Nf6 d4 d5 g3 c5
Nf3 Nf6 d4 d5 g3 c6
Nf3 Nf6 d4 d5 g3 e6
Nf3 Nf6 d4 d5 g3 g6
Nf3 Nf6 d4 d6
Nf3 Nf6 d4 d6 Bf4
Nf3 Nf6 d4 d6 Bf4 Bg4
Nf3 Nf6 d4 d6 Bf4 Nbd7
Nf3 Nf6 d4 d6 Bf4 Nh5
Nf3 Nf6 d4 d6 Bf4 c5
Nf3 Nf6 d4 d6 Bf4 g6
Nf3 Nf6 d4 d6 Bg5
Nf3 Nf6 d4 d6 Bg5 Bg4
Nf3 Nf6 d4 d6 Bg5 Nbd7
Nf3 Nf6 d4 d6 Bg5 Ne4
Nf3 Nf6 d4 d6 Bg5 g6
Nf3 Nf6 d4 d6 Bg5 h6
Nf3 Nf6 d4 d6 Nc3
Nf3 Nf6 d4 d6 Nc3 Bf5
Nf3 Nf6 d4 d6 Nc3 Bg4
Nf3 Nf6 d4 d6 Nc3 Nbd7
Nf3 Nf6 d4 d6 Nc3 d5
Nf3 Nf6 d4 d6 Nc3 g6
Nf3 Nf6 d4 d6 c4
Nf3 Nf6 d4 d6 c4 Bf5
Nf3 Nf6 d4 d6 c4 Bg4
Nf3 Nf6 d4 d6 c4 Nbd7
Nf3 Nf6 d4 d6 c4 c6
Nf3 Nf6 d4 d6 c4 g6
Nf3 Nf6 d4 d6 g3
Nf3 Nf6 d4 d6 g3 Bg4
Nf3 Nf6 d4 d6 g3 Nbd7
Nf3 Nf6 d4 d6 g3 c5
Nf3 Nf6 d4 d6 g3 c6
Nf3 Nf6 d4 d6 g3 g6
Nf3 Nf6 d4 e6
Nf3 Nf6 d4 e6 Bf4
Nf3 Nf6 d4 e6 Bf4 Be7
Nf3 Nf6 d4 e6 Bf4 b6
Nf3 Nf6 d4 e6 Bf4 c5
Nf3 Nf6 d4 e6 Bf4 d5
Nf3 Nf6 d4 e6 Bg5
Nf3 Nf6 d4 e6 Bg5 Be7
Nf3 Nf6 d4 e6 Bg5 b6
Nf3 Nf6 d4 e6 Bg5 c5
Nf3 Nf6 d4 e6 Bg5 d5
Nf3 Nf6 d4 e6 Bg5 h6
Nf3 Nf6 d4 e6 c4
Nf3 Nf6 d4 e6 c4 Bb4+
Nf3 Nf6 d4 e6 c4 b6
Nf3 Nf6 d4 e6 c4 c5
Nf3 Nf6 d4 e6 c4 d5
Nf3 Nf6 d4 e6 e3
Nf3 Nf6 d4 e6 e3 b6
Nf3 Nf6 d4 e6 e3 c5
Nf3 Nf6 d4 e6 e3 d5
Nf3 Nf6 d4 e6 g3
Nf3 Nf6 d4 e6 g3 b5
Nf3 Nf6 d4 e6 g3 b6
Nf3 Nf6 d4 e6 g3 c5
Nf3 Nf6 d4 e6 g3 d5
Nf3 Nf6 d4 g6
Nf3 Nf6 d4 g6 Bf4
Nf3 Nf6 d4 g6 Bf4 Bg7
Nf3 Nf6 d4 g6 Bf4 c5
Nf3 Nf6 d4 g6 Bf4 d6
Nf3 Nf6 d4 g6 Bg5
Nf3 Nf6 d4 g6 Bg5 Bg7
Nf3 Nf6 d4 g6 Bg5 Ne4
Nf3 Nf6 d4 g6 Nc3
Nf3 Nf6 d4 g6 Nc3 Bg7
Nf3 Nf6 d4 g6 Nc3 c5
Nf3 Nf6 d4 g6 Nc3 d5
Nf3 Nf6 d4 g6 Nc3 d6
Nf3 Nf6 d4 g6 c4
Nf3 Nf6 d4 g6 c4 Bg7
Nf3 Nf6 d4 g6 c4 c5
Nf3 Nf6 d4 g6 g3
Nf3 Nf6 d4 g6 g3 Bg7
Nf3 Nf6 d4 g6 g3 c5
Nf3 Nf6 d4 g6 g3 d5
Nf3 Nf6 g3
Nf3 Nf6 g3 b5
Nf3 Nf6 g3 b5 Bg2
Nf3 Nf6 g3 b5 Bg2 Bb7
Nf3 Nf6 g3 b5 Bg2 d5
Nf3 Nf6 g3 b5 Na3
Nf3 Nf6 g3 b5 Na3 Ba6
Nf3 Nf6 g3 b5 Na3 a6
Nf3 Nf6 g3 b5 Na3 b4
Nf3 Nf6 g3 b5 a4
Nf3 Nf6 g3 b5 a4 b4
Nf3 Nf6 g3 b5 d3
Nf3 Nf6 g3 b5 d3 Bb7
Nf3 Nf6 g3 b5 d3 d5
Nf3 Nf6 g3 b5 d3 e6
Nf3 Nf6 g3 b5 e3
Nf3 Nf6 g3 b5 e3 a6
Nf3 Nf6 g3 b6
Nf3 Nf6 g3 b6 Bg2
Nf3 Nf6 g3 b6 Bg2 Bb7
Nf3 Nf6 g3 b6 c4
Nf3 Nf6 g3 b6 c4 Bb7
Nf3 Nf6 g3 b6 c4 c5
Nf3 Nf6 g3 b6 c4 e6
Nf3 Nf6 g3 b6 d4
Nf3 Nf6 g3 b6 d4 Bb7
Nf3 Nf6 g3 b6 d4 e6
Nf3 Nf6 g3 c5
Nf3 Nf6 g3 c5 Bg2
Nf3 Nf6 g3 c5 Bg2 Nc6
Nf3 Nf6 g3 c5 Bg2 d5
Nf3 Nf6 g3 c5 Bg2 e6
Nf3 Nf6 g3 c5 Bg2 g6
Nf3 Nf6 g3 c5 c4
Nf3 Nf6 g3 c5 c4 Nc6
Nf3 Nf6 g3 c5 c4 b6
Nf3 Nf6 g3 c5 c4 d5
Nf3 Nf6 g3 c5 c4 e6
Nf3 Nf6 g3 c5 c4 g6
Nf3 Nf6 g3 d5
Nf3 Nf6 g3 d5 Bg2
Nf3 Nf6 g3 d5 Bg2 Bf5
Nf3 Nf6 g3 d5 Bg2 c5
Nf3 Nf6 g3 d5 Bg2 c6
Nf3 Nf6 g3 d5 Bg2 e6
Nf3 Nf6 g3 d5 Bg2 g6
Nf3 Nf6 g3 d5 c4
Nf3 Nf6 g3 d5 c4 c5
Nf3 Nf6 g3 d5 c4 c6
Nf3 Nf6 g3 d5 c4 d4
Nf3 Nf6 g3 d5 c4 dxc4
Nf3 Nf6 g3 d5 c4 e6
Nf3 Nf6 g3 g6
Nf3 Nf6 g3 g6 Bg2
Nf3 Nf6 g3 g6 Bg2 Bg7
Nf3 Nf6 g3 g6 Bg2 d5
Nf3 Nf6 g3 g6 b3
Nf3 Nf6 g3 g6 b3 Bg7
Nf3 Nf6 g3 g6 b3 b6
Nf3 Nf6 g3 g6 b3 d5
Nf3 Nf6 g3 g6 b3 d6
Nf3 Nf6 g3 g6 b4
Nf3 Nf6 g3 g6 b4 Bg7
Nf3 Nf6 g3 g6 b4 a5
Nf3 Nf6 g3 g6 b4 b6
Nf3 Nf6 g3 g6 b4 c6
Nf3 Nf6 g3 g6 b4 d5
Nf3 Nf6 g3 g6 c4
Nf3 Nf6 g3 g6 c4 Bg7
Nf3 Nf6 g3 g6 c4 c5
Nf3 Nf6 g3 g6 c4 c6
Nf3 Nf6 g3 g6 d4
Nf3 Nf6 g3 g6 d4 Bg7
Nf3 Nf6 g3 g6 d4 c5
Nf3 Nf6 g3 g6 d4 d5
Nf3 c5
Nf3 c5 b3
Nf3 c5 b3 Nc6
Nf3 c5 b3 Nc6 Bb2
Nf3 c5 b3 Nc6 Bb2 Nf6
Nf3 c5 b3 Nc6 Bb2 d5
Nf3 c5 b3 Nc6 Bb2 d6
Nf3 c5 b3 Nc6 Bb2 e6
Nf3 c5 b3 Nc6 c4
Nf3 c5 b3 Nc6 e3
Nf3 c5 b3 Nf6
Nf3 c5 b3 Nf6 Bb2
Nf3 c5 b3 Nf6 Bb2 Nc6
Nf3 c5 b3 Nf6 Bb2 b6
Nf3 c5 b3 Nf6 Bb2 d5
Nf3 c5 b3 Nf6 Bb2 e6
Nf3 c5 b3 Nf6 Bb2 g6
Nf3 c5 b3 Nf6 c4
Nf3 c5 b3 Nf6 c4 Nc6
Nf3 c5 b3 Nf6 c4 b6
Nf3 c5 b3 Nf6 c4 d5
Nf3 c5 b3 Nf6 c4 e6
Nf3 c5 b3 Nf6 c4 g6
Nf3 c5 b3 Nf6 e3
Nf3 c5 b3 Nf6 e3 Nc6
Nf3 c5 b3 Nf6 e3 b6
Nf3 c5 b3 Nf6 e3 d5
Nf3 c5 b3 Nf6 e3 e6
Nf3 c5 b3 Nf6 e3 g6
Nf3 c5 b3 b6
Nf3 c5 b3 b6 Bb2
Nf3 c5 b3 b6 Bb2 Bb7
Nf3 c5 b3 b6 c4
Nf3 c5 b3 b6 e3
Nf3 c5 b3 b6 g3
Nf3 c5 b3 b6 g3 Bb7
Nf3 c5 b3 d5
Nf3 c5 b3 d5 Bb2
Nf3 c5 b3 d5 Bb2 Nc6
Nf3 c5 b3 d5 Bb2 Nf6
Nf3 c5 b3 d5 Bb2 e6
Nf3 c5 b3 d5 Bb2 f6
Nf3 c5 b3 d5 e3
Nf3 c5 b3 d5 e3 Nc6
Nf3 c5 b3 d5 e3 Nf6
Nf3 c5 b3 d5 e3 a6
Nf3 c5 b3 d5 e3 e6
Nf3 c5 b3 d5 e3 f6
Nf3 c5 b3 d5 e4
Nf3 c5 b3 d6
Nf3 c5 b3 d6 Bb2
Nf3 c5 b3 d6 Bb2 Nc6
Nf3 c5 b3 d6 Bb2 Nd7
Nf3 c5 b3 d6 Bb2 e5
Nf3 c5 b3 d6 c4
Nf3 c5 b3 d6 c4 Nc6
Nf3 c5 b3 d6 c4 Nf6
Nf3 c5 b3 d6 c4 e5
Nf3 c5 b3 d6 c4 g6
Nf3 c5 b3 d6 d4
Nf3 c5 b3 d6 d4 cxd4
Nf3 c5 b3 d6 e3
Nf3 c5 b3 d6 e3 Nc6
Nf3 c5 b3 d6 e3 Nf6
Nf3 c5 b3 d6 e3 e5
Nf3 c5 b3 d6 g3
Nf3 c5 c4
Nf3 c5 c4 Nc6
Nf3 c5 c4 Nc6 Nc3
Nf3 c5 c4 Nc6 Nc3 Nd4
Nf3 c5 c4 Nc6 Nc3 Nf6
Nf3 c5 c4 Nc6 Nc3 e5
Nf3 c5 c4 Nc6 Nc3 e6
Nf3 c5 c4 Nc6 Nc3 g6
Nf3 c5 c4 Nc6 b3
Nf3 c5 c4 Nc6 b3 Nf6
Nf3 c5 c4 Nc6 b3 d6
Nf3 c5 c4 Nc6 b3 e5
Nf3 c5 c4 Nc6 b3 e6
Nf3 c5 c4 Nc6 b3 g6
Nf3 c5 c4 Nc6 d4
Nf3 c5 c4 Nc6 d4 cxd4
Nf3 c5 c4 Nc6 e3
Nf3 c5 c4 Nc6 e3 Nf6
Nf3 c5 c4 Nc6 e3 d6
Nf3 c5 c4 Nc6 e3 e5
Nf3 c5 c4 Nc6 e3 e6
Nf3 c5 c4 Nc6 e3 g6
Nf3 c5 c4 Nc6 g3
Nf3 c5 c4 Nc6 g3 Nf6
Nf3 c5 c4 Nc6 g3 e5
Nf3 c5 c4 Nc6 g3 g6
Nf3 c5 c4 Nf6
Nf3 c5 c4 Nf6 Nc3
Nf3 c5 c4 Nf6 Nc3 Nc6
Nf3 c5 c4 Nf6 Nc3 b6
Nf3 c5 c4 Nf6 Nc3 d5
Nf3 c5 c4 Nf6 Nc3 e6
Nf3 c5 c4 Nf6 Nc3 g6
Nf3 c5 c4 Nf6 b3
Nf3 c5 c4 Nf6 b3 Nc6
Nf3 c5 c4 Nf6 b3 b6
Nf3 c5 c4 Nf6 b3 d5
Nf3 c5 c4 Nf6 b3 e6
Nf3 c5 c4 Nf6 b3 g6
Nf3 c5 c4 Nf6 d4
Nf3 c5 c4 Nf6 d4 cxd4
Nf3 c5 c4 Nf6 d4 e6
Nf3 c5 c4 Nf6 d4 g6
Nf3 c5 c4 Nf6 e3
Nf3 c5 c4 Nf6 e3 Nc6
Nf3 c5 c4 Nf6 e3 b6
Nf3 c5 c4 Nf6 e3 d5
Nf3 c5 c4 Nf6 e3 e6
Nf3 c5 c4 Nf6 e3 g6
Nf3 c5 c4 Nf6 g3
Nf3 c5 c4 Nf6 g3 Nc6
Nf3 c5 c4 Nf6 g3 b6
Nf3 c5 c4 Nf6 g3 d5
Nf3 c5 c4 Nf6 g3 e6
Nf3 c5 c4 Nf6 g3 g6
Nf3 c5 c4 b6
Nf3 c5 c4 b6 Nc3
Nf3 c5 c4 b6 Nc3 Bb7
Nf3 c5 c4 b6 Nc3 Nf6
Nf3 c5 c4 b6 Nc3 e6
Nf3 c5 c4 b6 d4
Nf3 c5 c4 b6 d4 cxd4
Nf3 c5 c4 b6 e3
Nf3 c5 c4 b6 e3 Bb7
Nf3 c5 c4 b6 e3 Nf6
Nf3 c5 c4 b6 e4
Nf3 c5 c4 b6 g3
Nf3 c5 c4 b6 g3 Bb7
Nf3 c5 c4 b6 g3 Nf6
Nf3 c5 c4 b6 g3 g6
Nf3 c5 c4 e6
Nf3 c5 c4 e6 Nc3
Nf3 c5 c4 e6 Nc3 Nc6
Nf3 c5 c4 e6 Nc3 Nf6
Nf3 c5 c4 e6 Nc3 a6
Nf3 c5 c4 e6 Nc3 b6
Nf3 c5 c4 e6 Nc3 d5
Nf3 c5 c4 e6 d4
Nf3 c5 c4 e6 d4 Nf6
Nf3 c5 c4 e6 d4 a6
Nf3 c5 c4 e6 d4 cxd4
Nf3 c5 c4 e6 d4 d5
Nf3 c5 c4 e6 e3
Nf3 c5 c4 e6 e3 Nc6
Nf3 c5 c4 e6 e3 Nf6
Nf3 c5 c4 e6 e3 d5
Nf3 c5 c4 e6 g3
Nf3 c5 c4 e6 g3 Nc6
Nf3 c5 c4 e6 g3 Nf6
Nf3 c5 c4 e6 g3 a6
Nf3 c5 c4 e6 g3 b6
Nf3 c5 c4 e6 g3 d5
Nf3 c5 c4 g6
Nf3 c5 c4 g6 Nc3
Nf3 c5 c4 g6 Nc3 Bg7
Nf3 c5 c4 g6 Nc3 Nc6
Nf3 c5 c4 g6 d4
Nf3 c5 c4 g6 d4 Bg7
Nf3 c5 c4 g6 d4 Nf6
Nf3 c5 c4 g6 d4 cxd4
Nf3 c5 c4 g6 e3
Nf3 c5 c4 g6 e3 Bg7
Nf3 c5 c4 g6 e3 Nf6
Nf3 c5 c4 g6 e4
Nf3 c5 c4 g6 e4 Bg7
Nf3 c5 c4 g6 e4 Nc6
Nf3 c5 c4 g6 e4 d6
Nf3 c5 c4 g6 g3
Nf3 c5 c4 g6 g3 Bg7
Nf3 c5 c4 g6 g3 Nc6
Nf3 c5 c4 g6 g3 b6
Nf3 c5 e3
Nf3 c5 e3 Nc6
Nf3 c5 e3 Nc6 Bb5
Nf3 c5 e3 Nc6 b3
Nf3 c5 e3 Nc6 c4
Nf3 c5 e3 Nc6 d4
Nf3 c5 e3 Nc6 d4 cxd4
Nf3 c5 e3 Nc6 d4 d5
Nf3 c5 e3 Nc6 d4 e6
Nf3 c5 e3 Nf6
Nf3 c5 e3 Nf6 b3
Nf3 c5 e3 Nf6 b3 Nc6
Nf3 c5 e3 Nf6 b3 b6
Nf3 c5 e3 Nf6 b3 d5
Nf3 c5 e3 Nf6 b3 e6
Nf3 c5 e3 Nf6 b3 g6
Nf3 c5 e3 Nf6 c4
Nf3 c5 e3 Nf6 c4 Nc6
Nf3 c5 e3 Nf6 c4 b6
Nf3 c5 e3 Nf6 c4 d5
Nf3 c5 e3 Nf6 c4 e6
Nf3 c5 e3 Nf6 c4 g6
Nf3 c5 e3 Nf6 d4
Nf3 c5 e3 Nf6 d4 b6
Nf3 c5 e3 Nf6 d4 cxd4
Nf3 c5 e3 Nf6 d4 d5
Nf3 c5 e3 Nf6 d4 e6
Nf3 c5 e3 Nf6 d4 g6
Nf3 c5 e3 d5
Nf3 c5 e3 d5 Bb5+
Nf3 c5 e3 d5 Bb5+ Bd7
Nf3 c5 e3 d5 Bb5+ Nd7
Nf3 c5 e3 d5 b3
Nf3 c5 e3 d5 b3 Nc6
Nf3 c5 e3 d5 b3 Nf6
Nf3 c5 e3 d5 b3 a6
Nf3 c5 e3 d5 b3 e6
Nf3 c5 e3 d5 b3 f6
Nf3 c5 e3 d5 c4
Nf3 c5 e3 d5 c4 Nf6
Nf3 c5 e3 d5 c4 d4
Nf3 c5 e3 d5 c4 e6
Nf3 c5 e3 d5 d4
Nf3 c5 e3 d5 d4 Nc6
Nf3 c5 e3 d5 d4 Nf6
Nf3 c5 e3 d5 d4 cxd4
Nf3 c5 e3 d5 d4 e6
Nf3 c5 e3 e6
Nf3 c5 e3 g6
Nf3 c5 e3 g6 Be2
Nf3 c5 e3 g6 c4
Nf3 c5 e3 g6 c4 Bg7
Nf3 c5 e3 g6 c4 Nf6
Nf3 c5 e3 g6 d4
Nf3 c5 e3 g6 d4 Bg7
Nf3 c5 e3 g6 d4 Nf6
Nf3 c5 e3 g6 d4 cxd4
Nf3 c5 e4
Nf3 c5 e4 Nc6
Nf3 c5 e4 Nc6 Bb5
Nf3 c5 e4 Nc6 Bb5 Nf6
Nf3 c5 e4 Nc6 Bb5 d6
Nf3 c5 e4 Nc6 Bb5 e5
Nf3 c5 e4 Nc6 Bb5 e6
Nf3 c5 e4 Nc6 Bb5 g6
Nf3 c5 e4 Nc6 Nc3
Nf3 c5 e4 Nc6 Nc3 Nf6
Nf3 c5 e4 Nc6 Nc3 d6
Nf3 c5 e4 Nc6 Nc3 e5
Nf3 c5 e4 Nc6 Nc3 e6
Nf3 c5 e4 Nc6 Nc3 g6
Nf3 c5 e4 Nc6 c3
Nf3 c5 e4 Nc6 c3 Nf6
Nf3 c5 e4 Nc6 c3 d5
Nf3 c5 e4 Nc6 c3 d6
Nf3 c5 e4 Nc6 c3 e5
Nf3 c5 e4 Nc6 c3 e6
Nf3 c5 e4 Nc6 d4
Nf3 c5 e4 Nc6 d4 cxd4
Nf3 c5 e4 d6
Nf3 c5 e4 d6 Bb5+
Nf3 c5 e4 d6 Bb5+ Bd7
Nf3 c5 e4 d6 Bb5+ Nc6
Nf3 c5 e4 d6 Bb5+ Nd7
Nf3 c5 e4 d6 Bc4
Nf3 c5 e4 d6 Bc4 Nc6
Nf3 c5 e4 d6 Bc4 Nf6
Nf3 c5 e4 d6 Bc4 e6
Nf3 c5 e4 d6 Nc3
Nf3 c5 e4 d6 Nc3 Nc6
Nf3 c5 e4 d6 Nc3 Nf6
Nf3 c5 e4 d6 Nc3 a6
Nf3 c5 e4 d6 Nc3 e5
Nf3 c5 e4 d6 Nc3 e6
Nf3 c5 e4 d6 c3
Nf3 c5 e4 d6 c3 Nf6
Nf3 c5 e4 d6 d4
Nf3 c5 e4 d6 d4 Nf6
Nf3 c5 e4 d6 d4 cxd4
Nf3 c5 e4 e6
Nf3 c5 e4 e6 Nc3
Nf3 c5 e4 e6 Nc3 Nc6
Nf3 c5 e4 e6 Nc3 a6
Nf3 c5 e4 e6 Nc3 d6
Nf3 c5 e4 e6 b3
Nf3 c5 e4 e6 b3 Nc6
Nf3 c5 e4 e6 b3 Nf6
Nf3 c5 e4 e6 b3 a6
Nf3 c5 e4 e6 b3 b6
Nf3 c5 e4 e6 b3 d6
Nf3 c5 e4 e6 c3
Nf3 c5 e4 e6 c3 Nc6
Nf3 c5 e4 e6 c3 Nf6
Nf3 c5 e4 e6 c3 d5
Nf3 c5 e4 e6 d3
Nf3 c5 e4 e6 d3 Nc6
Nf3 c5 e4 e6 d3 b6
Nf3 c5 e4 e6 d3 d5
Nf3 c5 e4 e6 d3 d6
Nf3 c5 e4 e6 d4
Nf3 c5 e4 e6 d4 cxd4
Nf3 c5 e4 g6
Nf3 c5 e4 g6 Bc4
Nf3 c5 e4 g6 Bc4 Bg7
Nf3 c5 e4 g6 Bc4 Nc6
Nf3 c5 e4 g6 Bc4 Nf6
Nf3 c5 e4 g6 Nc3
Nf3 c5 e4 g6 Nc3 Bg7
Nf3 c5 e4 g6 Nc3 Nc6
Nf3 c5 e4 g6 c3
Nf3 c5 e4 g6 c3 Bg7
Nf3 c5 e4 g6 c3 Nf6
Nf3 c5 e4 g6 c3 d5
Nf3 c5 e4 g6 c4
Nf3 c5 e4 g6 c4 Bg7
Nf3 c5 e4 g6 c4 Nc6
Nf3 c5 e4 g6 c4 d6
Nf3 c5 e4 g6 d4
Nf3 c5 e4 g6 d4 Bg7
Nf3 c5 e4 g6 d4 cxd4
Nf3 c5 g3
Nf3 c5 g3 Nc6
Nf3 c5 g3 Nc6 Bg2
Nf3 c5 g3 Nc6 Bg2 Nf6
Nf3 c5 g3 Nc6 Bg2 d5
Nf3 c5 g3 Nc6 Bg2 e5
Nf3 c5 g3 Nc6 Bg2 g6
Nf3 c5 g3 Nc6 c4
Nf3 c5 g3 Nc6 c4 Nf6
Nf3 c5 g3 Nc6 c4 e5
Nf3 c5 g3 Nc6 c4 g6
Nf3 c5 g3 Nc6 d4
Nf3 c5 g3 Nc6 d4 cxd4
Nf3 c5 g3 Nc6 d4 d5
Nf3 c5 g3 Nc6 d4 e6
Nf3 c5 g3 Nf6
Nf3 c5 g3 Nf6 Bg2
Nf3 c5 g3 Nf6 Bg2 Nc6
Nf3 c5 g3 Nf6 Bg2 d5
Nf3 c5 g3 Nf6 Bg2 e6
Nf3 c5 g3 Nf6 Bg2 g6
Nf3 c5 g3 Nf6 c4
Nf3 c5 g3 Nf6 c4 Nc6
Nf3 c5 g3 Nf6 c4 b6
Nf3 c5 g3 Nf6 c4 d5
Nf3 c5 g3 Nf6 c4 e6
Nf3 c5 g3 Nf6 c4 g6
Nf3 c5 g3 b6
Nf3 c5 g3 b6 Bg2
Nf3 c5 g3 b6 Bg2 Bb7
Nf3 c5 g3 b6 c4
Nf3 c5 g3 b6 e4
Nf3 c5 g3 b6 e4 Bb7
Nf3 c5 g3 d5
Nf3 c5 g3 d5 Bg2
Nf3 c5 g3 d5 Bg2 Nc6
Nf3 c5 g3 d5 Bg2 Nf6
Nf3 c5 g3 d5 Bg2 e6
Nf3 c5 g3 d5 Bg2 g6
Nf3 c5 g3 d5 c4
Nf3 c5 g3 d5 c4 Nf6
Nf3 c5 g3 d5 c4 d4
Nf3 c5 g3 d5 c4 dxc4
Nf3 c5 g3 d5 c4 e6
Nf3 c5 g3 g6
Nf3 c5 g3 g6 Bg2
Nf3 c5 g3 g6 Bg2 Bg7
Nf3 c5 g3 g6 Bg2 Nc6
Nf3 c5 g3 g6 c3
Nf3 c5 g3 g6 c3 Bg7
Nf3 c5 g3 g6 c3 Nf6
Nf3 c5 g3 g6 c3 b6
Nf3 c5 g3 g6 c4
Nf3 c5 g3 g6 c4 Bg7
Nf3 c5 g3 g6 c4 Nc6
Nf3 c5 g3 g6 c4 b6
Nf3 c5 g3 g6 d4
Nf3 d5
Nf3 d5 b3
Nf3 d5 b3 Bf5
Nf3 d5 b3 Bf5 Ba3
Nf3 d5 b3 Bf5 Bb2
Nf3 d5 b3 Bf5 Bb2 Nd7
Nf3 d5 b3 Bf5 Bb2 Nf6
Nf3 d5 b3 Bf5 Bb2 e6
Nf3 d5 b3 Bf5 Bb2 h6
Nf3 d5 b3 Bf5 e3
Nf3 d5 b3 Bf5 g3
Nf3 d5 b3 Bg4
Nf3 d5 b3 Bg4 Bb2
Nf3 d5 b3 Bg4 Bb2 Bxf3
Nf3 d5 b3 Bg4 Bb2 Nd7
Nf3 d5 b3 Bg4 Bb2 Nf6
Nf3 d5 b3 Bg4 Bb2 c6
Nf3 d5 b3 Bg4 Bb2 e6
Nf3 d5 b3 Bg4 Ne5
Nf3 d5 b3 Bg4 Ne5 Bf5
Nf3 d5 b3 Bg4 Ne5 Bh5
Nf3 d5 b3 Bg4 e3
Nf3 d5 b3 Bg4 e3 Nd7
Nf3 d5 b3 Bg4 e3 Nf6
Nf3 d5 b3 Bg4 e3 c6
Nf3 d5 b3 Bg4 e3 e5
Nf3 d5 b3 Bg4 e3 e6
Nf3 d5 b3 Bg4 g3
Nf3 d5 b3 Nf6
Nf3 d5 b3 Nf6 Bb2
Nf3 d5 b3 Nf6 Bb2 Bf5
Nf3 d5 b3 Nf6 Bb2 Bg4
Nf3 d5 b3 Nf6 Bb2 c5
Nf3 d5 b3 Nf6 Bb2 e6
Nf3 d5 b3 Nf6 Bb2 g6
Nf3 d5 b3 Nf6 e3
Nf3 d5 b3 Nf6 e3 Bf5
Nf3 d5 b3 Nf6 e3 Bg4
Nf3 d5 b3 Nf6 e3 c5
Nf3 d5 b3 Nf6 e3 e6
Nf3 d5 b3 Nf6 e3 g6
Nf3 d5 b3 Nf6 g3
Nf3 d5 b3 Nf6 g3 Bf5
Nf3 d5 b3 Nf6 g3 Bg4
Nf3 d5 b3 Nf6 g3 c5
Nf3 d5 b3 Nf6 g3 e6
Nf3 d5 b3 Nf6 g3 g6
Nf3 d5 b3 c5
Nf3 d5 b3 c5 Bb2
Nf3 d5 b3 c5 Bb2 Nc6
Nf3 d5 b3 c5 Bb2 Nf6
Nf3 d5 b3 c5 Bb2 e6
Nf3 d5 b3 c5 Bb2 f6
Nf3 d5 b3 c5 e3
Nf3 d5 b3 c5 e3 Nc6
Nf3 d5 b3 c5 e3 Nf6
Nf3 d5 b3 c5 e3 a6
Nf3 d5 b3 c5 e3 e6
Nf3 d5 b3 c5 e3 f6
Nf3 d5 b3 c5 e4
Nf3 d5 b3 c6
Nf3 d5 b3 c6 Bb2
Nf3 d5 b3 c6 Bb2 Bf5
Nf3 d5 b3 c6 Bb2 Bg4
Nf3 d5 b3 c6 Bb2 Nf6
Nf3 d5 b3 c6 Bb2 h6
Nf3 d5 b3 c6 g3
Nf3 d5 c4
Nf3 d5 c4 c6
Nf3 d5 c4 c6 b3
Nf3 d5 c4 c6 b3 Bf5
Nf3 d5 c4 c6 b3 Bg4
Nf3 d5 c4 c6 b3 Nf6
Nf3 d5 c4 c6 b3 dxc4
Nf3 d5 c4 c6 cxd5
Nf3 d5 c4 c6 cxd5 cxd5
Nf3 d5 c4 c6 d4
Nf3 d5 c4 c6 d4 Nf6
Nf3 d5 c4 c6 d4 dxc4
Nf3 d5 c4 c6 d4 e6
Nf3 d5 c4 c6 e3
Nf3 d5 c4 c6 e3 Bg4
Nf3 d5 c4 c6 e3 Nf6
Nf3 d5 c4 c6 e3 e6
Nf3 d5 c4 c6 g3
Nf3 d5 c4 c6 g3 Bg4
Nf3 d5 c4 c6 g3 Nf6
Nf3 d5 c4 c6 g3 dxc4
Nf3 d5 c4 c6 g3 g6
Nf3 d5 c4 d4
Nf3 d5 c4 d4 a3
Nf3 d5 c4 d4 a3 a5
Nf3 d5 c4 d4 a3 c5
Nf3 d5 c4 d4 a3 g6
Nf3 d5 c4 d4 b4
Nf3 d5 c4 d4 b4 Bg4
Nf3 d5 c4 d4 b4 c5
Nf3 d5 c4 d4 b4 f6
Nf3 d5 c4 d4 b4 g5
Nf3 d5 c4 d4 b4 g6
Nf3 d5 c4 d4 d3
Nf3 d5 c4 d4 d3 Nc6
Nf3 d5 c4 d4 d3 c5
Nf3 d5 c4 d4 d3 g6
Nf3 d5 c4 d4 e3
Nf3 d5 c4 d4 e3 Nc6
Nf3 d5 c4 d4 e3 c5
Nf3 d5 c4 d4 e3 dxe3
Nf3 d5 c4 d4 g3
Nf3 d5 c4 d4 g3 Nc6
Nf3 d5 c4 d4 g3 Nf6
Nf3 d5 c4 d4 g3 c5
Nf3 d5 c4 d4 g3 g6
Nf3 d5 c4 dxc4
Nf3 d5 c4 dxc4 Na3
Nf3 d5 c4 dxc4 Na3 Nf6
Nf3 d5 c4 dxc4 Na3 a6
Nf3 d5 c4 dxc4 Na3 c5
Nf3 d5 c4 dxc4 Na3 e5
Nf3 d5 c4 dxc4 Na3 g6
Nf3 d5 c4 dxc4 Qa4+
Nf3 d5 c4 dxc4 Qa4+ Bd7
Nf3 d5 c4 dxc4 Qa4+ Nc6
Nf3 d5 c4 dxc4 Qa4+ Nd7
Nf3 d5 c4 dxc4 Qa4+ Qd7
Nf3 d5 c4 dxc4 Qa4+ c6
Nf3 d5 c4 dxc4 e3
Nf3 d5 c4 dxc4 e3 Be6
Nf3 d5 c4 dxc4 e3 Nf6
Nf3 d5 c4 dxc4 e3 a6
Nf3 d5 c4 dxc4 e3 c5
Nf3 d5 c4 dxc4 e3 e6
Nf3 d5 c4 dxc4 e4
Nf3 d5 c4 dxc4 e4 Bg4
Nf3 d5 c4 dxc4 e4 Nf6
Nf3 d5 c4 dxc4 e4 c5
Nf3 d5 c4 dxc4 g3
Nf3 d5 c4 dxc4 g3 Nc6
Nf3 d5 c4 dxc4 g3 Nd7
Nf3 d5 c4 dxc4 g3 Nf6
Nf3 d5 c4 dxc4 g3 c5
Nf3 d5 c4 dxc4 g3 c6
Nf3 d5 c4 e6
Nf3 d5 c4 e6 b3
Nf3 d5 c4 e6 b3 Be7
Nf3 d5 c4 e6 b3 Nf6
Nf3 d5 c4 e6 b3 a5
Nf3 d5 c4 e6 b3 c5
Nf3 d5 c4 e6 b3 d4
Nf3 d5 c4 e6 d4
Nf3 d5 c4 e6 d4 Nf6
Nf3 d5 c4 e6 d4 a6
Nf3 d5 c4 e6 d4 c5
Nf3 d5 c4 e6 d4 c6
Nf3 d5 c4 e6 d4 dxc4
Nf3 d5 c4 e6 e3
Nf3 d5 c4 e6 e3 Nf6
Nf3 d5 c4 e6 e3 c5
Nf3 d5 c4 e6 e3 c6
Nf3 d5 c4 e6 e3 dxc4
Nf3 d5 c4 e6 g3
Nf3 d5 c4 e6 g3 Nf6
Nf3 d5 c4 e6 g3 c5
Nf3 d5 c4 e6 g3 c6
Nf3 d5 c4 e6 g3 d4
Nf3 d5 c4 e6 g3 dxc4
Nf3 d5 d4
Nf3 d5 d4 Nc6
Nf3 d5 d4 Nc6 Bf4
Nf3 d5 d4 Nc6 Bf4 Bf5
Nf3 d5 d4 Nc6 Bf4 Bg4
Nf3 d5 d4 Nc6 Bf4 Nf6
Nf3 d5 d4 Nc6 Bf4 e6
Nf3 d5 d4 Nc6 Bg5
Nf3 d5 d4 Nc6 Bg5 Bg4
Nf3 d5 d4 Nc6 Bg5 Nf6
Nf3 d5 d4 Nc6 Bg5 f6
Nf3 d5 d4 Nc6 Bg5 h6
Nf3 d5 d4 Nc6 c4
Nf3 d5 d4 Nc6 c4 Bg4
Nf3 d5 d4 Nc6 c4 e5
Nf3 d5 d4 Nc6 c4 e6
Nf3 d5 d4 Nc6 e3
Nf3 d5 d4 Nc6 e3 Bf5
Nf3 d5 d4 Nc6 e3 Bg4
Nf3 d5 d4 Nc6 e3 Nf6
Nf3 d5 d4 Nc6 e3 e6
Nf3 d5 d4 Nc6 g3
Nf3 d5 d4 Nc6 g3 Bf5
Nf3 d5 d4 Nc6 g3 Bg4
Nf3 d5 d4 Nc6 g3 Nf6
Nf3 d5 d4 Nc6 g3 g6
Nf3 d5 d4 Nf6
Nf3 d5 d4 Nf6 Bf4
Nf3 d5 d4 Nf6 Bf4 Bf5
Nf3 d5 d4 Nf6 Bf4 c5
Nf3 d5 d4 Nf6 Bf4 c6
Nf3 d5 d4 Nf6 Bf4 e6
Nf3 d5 d4 Nf6 Bf4 g6
Nf3 d5 d4 Nf6 Bg5
Nf3 d5 d4 Nf6 Bg5 Nbd7
Nf3 d5 d4 Nf6 Bg5 Ne4
Nf3 d5 d4 Nf6 Bg5 c5
Nf3 d5 d4 Nf6 Bg5 c6
Nf3 d5 d4 Nf6 Bg5 e6
Nf3 d5 d4 Nf6 c4
Nf3 d5 d4 Nf6 c4 c6
Nf3 d5 d4 Nf6 c4 dxc4
Nf3 d5 d4 Nf6 c4 e6
Nf3 d5 d4 Nf6 e3
Nf3 d5 d4 Nf6 e3 Bf5
Nf3 d5 d4 Nf6 e3 c5
Nf3 d5 d4 Nf6 e3 c6
Nf3 d5 d4 Nf6 e3 e6
Nf3 d5 d4 Nf6 e3 g6
Nf3 d5 d4 Nf6 g3
Nf3 d5 d4 Nf6 g3 Bf5
Nf3 d5 d4 Nf6 g3 c5
Nf3 d5 d4 Nf6 g3 c6
Nf3 d5 d4 Nf6 g3 e6
Nf3 d5 d4 Nf6 g3 g6
Nf3 d5 d4 c5
Nf3 d5 d4 c5 c3
Nf3 d5 d4 c5 c3 Nc6
Nf3 d5 d4 c5 c3 Nd7
Nf3 d5 d4 c5 c3 Nf6
Nf3 d5 d4 c5 c3 cxd4
Nf3 d5 d4 c5 c3 e6
Nf3 d5 d4 c5 c4
Nf3 d5 d4 c5 c4 Nf6
Nf3 d5 d4 c5 c4 cxd4
Nf3 d5 d4 c5 c4 dxc4
Nf3 d5 d4 c5 c4 e6
Nf3 d5 d4 c5 dxc5
Nf3 d5 d4 c5 dxc5 Nc6
Nf3 d5 d4 c5 dxc5 Nf6
Nf3 d5 d4 c5 dxc5 Qa5+
Nf3 d5 d4 c5 dxc5 e6
Nf3 d5 d4 c5 e3
Nf3 d5 d4 c5 e3 Nc6
Nf3 d5 d4 c5 e3 Nf6
Nf3 d5 d4 c5 e3 cxd4
Nf3 d5 d4 c5 e3 e6
Nf3 d5 d4 c5 g3
Nf3 d5 d4 c5 g3 Nc6
Nf3 d5 d4 c5 g3 Nf6
Nf3 d5 d4 c5 g3 cxd4
Nf3 d5 d4 c5 g3 e6
Nf3 d5 d4 c6
Nf3 d5 d4 c6 Bf4
Nf3 d5 d4 c6 Bf4 Bf5
Nf3 d5 d4 c6 Bf4 Bg4
Nf3 d5 d4 c6 Bf4 Nf6
Nf3 d5 d4 c6 Bf4 Qb6
Nf3 d5 d4 c6 Bf4 e6
Nf3 d5 d4 c6 c3
Nf3 d5 d4 c6 c3 Bf5
Nf3 d5 d4 c6 c3 Bg4
Nf3 d5 d4 c6 c3 Nf6
Nf3 d5 d4 c6 c3 e6
Nf3 d5 d4 c6 c3 g6
Nf3 d5 d4 c6 c4
Nf3 d5 d4 c6 c4 Nf6
Nf3 d5 d4 c6 c4 dxc4
Nf3 d5 d4 c6 c4 e6
Nf3 d5 d4 c6 e3
Nf3 d5 d4 c6 e3 Bf5
Nf3 d5 d4 c6 e3 Bg4
Nf3 d5 d4 c6 e3 Nf6
Nf3 d5 d4 c6 e3 e6
Nf3 d5 d4 c6 e3 f5
Nf3 d5 d4 c6 g3
Nf3 d5 d4 c6 g3 Bf5
Nf3 d5 d4 c6 g3 Bg4
Nf3 d5 d4 c6 g3 Nf6
Nf3 d5 d4 c6 g3 e6
Nf3 d5 d4 c6 g3 g6
Nf3 d5 d4 e6
Nf3 d5 d4 e6 Bf4
Nf3 d5 d4 e6 Bf4 Bd6
Nf3 d5 d4 e6 Bf4 Nf6
Nf3 d5 d4 e6 Bf4 c5
Nf3 d5 d4 e6 Bf4 c6
Nf3 d5 d4 e6 Bf4 f5
Nf3 d5 d4 e6 Bg5
Nf3 d5 d4 e6 Bg5 Be7
Nf3 d5 d4 e6 Bg5 Nf6
Nf3 d5 d4 e6 Bg5 f6
Nf3 d5 d4 e6 c4
Nf3 d5 d4 e6 c4 Nf6
Nf3 d5 d4 e6 c4 a6
Nf3 d5 d4 e6 c4 c5
Nf3 d5 d4 e6 c4 c6
Nf3 d5 d4 e6 c4 dxc4
Nf3 d5 d4 e6 e3
Nf3 d5 d4 e6 e3 Bd6
Nf3 d5 d4 e6 e3 Nf6
Nf3 d5 d4 e6 e3 c5
Nf3 d5 d4 e6 e3 c6
Nf3 d5 d4 e6 e3 f5
Nf3 d5 d4 e6 g3
Nf3 d5 d4 e6 g3 Nf6
Nf3 d5 d4 e6 g3 b5
Nf3 d5 d4 e6 g3 c5
Nf3 d5 d4 e6 g3 c6
Nf3 d5 d4 e6 g3 f5
Nf3 d5 e3
Nf3 d5 e3 Nf6
Nf3 d5 e3 Nf6 b3
Nf3 d5 e3 Nf6 b3 Bf5
Nf3 d5 e3 Nf6 b3 Bg4
Nf3 d5 e3 Nf6 b3 c5
Nf3 d5 e3 Nf6 b3 e6
Nf3 d5 e3 Nf6 b3 g6
Nf3 d5 e3 Nf6 c4
Nf3 d5 e3 Nf6 c4 c5
Nf3 d5 e3 Nf6 c4 c6
Nf3 d5 e3 Nf6 c4 dxc4
Nf3 d5 e3 Nf6 c4 e6
Nf3 d5 e3 Nf6 c4 g6
Nf3 d5 e3 Nf6 d4
Nf3 d5 e3 Nf6 d4 Bf5
Nf3 d5 e3 Nf6 d4 c5
Nf3 d5 e3 Nf6 d4 c6
Nf3 d5 e3 Nf6 d4 e6
Nf3 d5 e3 Nf6 d4 g6
Nf3 d5 e3 c5
Nf3 d5 e3 c5 Bb5+
Nf3 d5 e3 c5 Bb5+ Bd7
Nf3 d5 e3 c5 Bb5+ Nd7
Nf3 d5 e3 c5 b3
Nf3 d5 e3 c5 b3 Nc6
Nf3 d5 e3 c5 b3 Nf6
Nf3 d5 e3 c5 b3 a6
Nf3 d5 e3 c5 b3 e6
Nf3 d5 e3 c5 b3 f6
Nf3 d5 e3 c5 c4
Nf3 d5 e3 c5 c4 Nf6
Nf3 d5 e3 c5 c4 d4
Nf3 d5 e3 c5 c4 e6
Nf3 d5 e3 c5 d4
Nf3 d5 e3 c5 d4 Nc6
Nf3 d5 e3 c5 d4 Nf6
Nf3 d5 e3 c5 d4 cxd4
Nf3 d5 e3 c5 d4 e6
Nf3 d5 e3 c6
Nf3 d5 e3 c6 b3
Nf3 d5 e3 c6 c4
Nf3 d5 e3 c6 c4 Bg4
Nf3 d5 e3 c6 c4 Nf6
Nf3 d5 e3 c6 c4 e6
Nf3 d5 e3 e6
Nf3 d5 e3 e6 b3
Nf3 d5 e3 e6 b3 Nf6
Nf3 d5 e3 e6 b3 c5
Nf3 d5 e3 e6 b3 f5
Nf3 d5 e3 e6 c4
Nf3 d5 e3 e6 c4 Nf6
Nf3 d5 e3 e6 c4 c5
Nf3 d5 e3 e6 c4 c6
Nf3 d5 e3 e6 c4 dxc4
Nf3 d5 e3 e6 d4
Nf3 d5 e3 g6
Nf3 d5 e3 g6 c4
Nf3 d5 e3 g6 c4 Bg7
Nf3 d5 e3 g6 c4 Nf6
Nf3 d5 e3 g6 c4 c6
Nf3 d5 e3 g6 c4 dxc4
Nf3 d5 e3 g6 c4 e6
Nf3 d5 e3 g6 d4
Nf3 d5 g3
Nf3 d5 g3 Bg4
Nf3 d5 g3 Bg4 Bg2
Nf3 d5 g3 Bg4 Bg2 Nd7
Nf3 d5 g3 Bg4 Bg2 Nf6
Nf3 d5 g3 Bg4 Bg2 c6
Nf3 d5 g3 Bg4 Bg2 e6
Nf3 d5 g3 Bg4 Ne5
Nf3 d5 g3 Bg4 Ne5 Be6
Nf3 d5 g3 Bg4 Ne5 Bf5
Nf3 d5 g3 Bg4 Ne5 Bh5
Nf3 d5 g3 Nf6
Nf3 d5 g3 Nf6 Bg2
Nf3 d5 g3 Nf6 Bg2 Bf5
Nf3 d5 g3 Nf6 Bg2 c5
Nf3 d5 g3 Nf6 Bg2 c6
Nf3 d5 g3 Nf6 Bg2 e6
Nf3 d5 g3 Nf6 Bg2 g6
Nf3 d5 g3 Nf6 c4
Nf3 d5 g3 Nf6 c4 c5
Nf3 d5 g3 Nf6 c4 c6
Nf3 d5 g3 Nf6 c4 d4
Nf3 d5 g3 Nf6 c4 dxc4
Nf3 d5 g3 Nf6 c4 e6
Nf3 d5 g3 c5
Nf3 d5 g3 c5 Bg2
Nf3 d5 g3 c5 Bg2 Nc6
Nf3 d5 g3 c5 Bg2 Nf6
Nf3 d5 g3 c5 Bg2 e6
Nf3 d5 g3 c5 Bg2 g6
Nf3 d5 g3 c5 c4
Nf3 d5 g3 c5 c4 Nf6
Nf3 d5 g3 c5 c4 d4
Nf3 d5 g3 c5 c4 dxc4
Nf3 d5 g3 c5 c4 e6
Nf3 d5 g3 c6
Nf3 d5 g3 c6 Bg2
Nf3 d5 g3 c6 Bg2 Bf5
Nf3 d5 g3 c6 Bg2 Bg4
Nf3 d5 g3 c6 Bg2 Nf6
Nf3 d5 g3 c6 Bg2 g6
Nf3 d5 g3 c6 b3
Nf3 d5 g3 c6 b3 Bf5
Nf3 d5 g3 c6 b3 Bg4
Nf3 d5 g3 c6 b3 Nf6
Nf3 d5 g3 c6 c4
Nf3 d5 g3 c6 c4 Bg4
Nf3 d5 g3 c6 c4 Nf6
Nf3 d5 g3 c6 c4 dxc4
Nf3 d5 g3 c6 c4 g6
Nf3 d5 g3 g6
Nf3 d5 g3 g6 Bg2
Nf3 d5 g3 g6 Bg2 Bg7
Nf3 d5 g3 g6 c4
Nf3 d5 g3 g6 c4 Nf6
Nf3 d5 g3 g6 c4 c6
Nf3 d5 g3 g6 c4 d4
Nf3 d5 g3 g6 c4 dxc4
Nf3 d5 g3 g6 c4 e6
Nf3 d5 g3 g6 d4
Nf3 d5 g3 g6 d4 Bg7
Nf3 d5 g3 g6 d4 Nf6
Nf3 d5 g3 g6 d4 c6
Nf3 f5
Nf3 f5 b3
Nf3 f5 b3 Nf6
Nf3 f5 b3 Nf6 Bb2
Nf3 f5 b3 Nf6 Bb2 d6
Nf3 f5 b3 Nf6 Bb2 e6
Nf3 f5 b3 Nf6 Bb2 g6
Nf3 f5 b3 Nf6 c4
Nf3 f5 b3 Nf6 g3
Nf3 f5 b3 d6
Nf3 f5 b3 d6 Bb2
Nf3 f5 b3 d6 d4
Nf3 f5 b3 d6 d4 Nf6
Nf3 f5 b3 d6 d4 e6
Nf3 f5 b3 d6 d4 g6
Nf3 f5 b3 d6 e3
Nf3 f5 c4
Nf3 f5 c4 Nf6
Nf3 f5 c4 Nf6 Nc3
Nf3 f5 c4 Nf6 Nc3 d6
Nf3 f5 c4 Nf6 Nc3 e6
Nf3 f5 c4 Nf6 Nc3 g6
Nf3 f5 c4 Nf6 b3
Nf3 f5 c4 Nf6 b3 d6
Nf3 f5 c4 Nf6 b3 e6
Nf3 f5 c4 Nf6 b3 g6
Nf3 f5 c4 Nf6 d4
Nf3 f5 c4 Nf6 d4 d6
Nf3 f5 c4 Nf6 d4 e6
Nf3 f5 c4 Nf6 d4 g6
Nf3 f5 c4 Nf6 g3
Nf3 f5 c4 Nf6 g3 b6
Nf3 f5 c4 Nf6 g3 d6
Nf3 f5 c4 Nf6 g3 e6
Nf3 f5 c4 Nf6 g3 g6
Nf3 f5 c4 d6
Nf3 f5 c4 d6 Nc3
Nf3 f5 c4 d6 d4
Nf3 f5 c4 d6 d4 Nf6
Nf3 f5 c4 d6 d4 g6
Nf3 f5 c4 d6 g3
Nf3 f5 c4 g6
Nf3 f5 c4 g6 Nc3
Nf3 f5 c4 g6 Nc3 Bg7
Nf3 f5 c4 g6 Nc3 Nf6
Nf3 f5 c4 g6 d4
Nf3 f5 c4 g6 g3
Nf3 f5 c4 g6 g3 Bg7
Nf3 f5 c4 g6 g3 Nf6
Nf3 f5 d3
Nf3 f5 d3 Nc6
Nf3 f5 d3 Nc6 c4
Nf3 f5 d3 Nc6 d4
Nf3 f5 d3 Nc6 d4 Nf6
Nf3 f5 d3 Nc6 d4 d5
Nf3 f5 d3 Nc6 d4 d6
Nf3 f5 d3 Nc6 d4 e6
Nf3 f5 d3 Nc6 e4
Nf3 f5 d3 Nc6 e4 d6
Nf3 f5 d3 Nc6 e4 e5
Nf3 f5 d3 Nc6 g3
Nf3 f5 d3 Nf6
Nf3 f5 d3 Nf6 Bg5
Nf3 f5 d3 Nf6 Nbd2
Nf3 f5 d3 Nf6 Nc3
Nf3 f5 d3 Nf6 e4
Nf3 f5 d3 Nf6 e4 d6
Nf3 f5 d3 Nf6 e4 e5
Nf3 f5 d3 Nf6 e4 e6
Nf3 f5 d3 Nf6 e4 fxe4
Nf3 f5 d3 Nf6 g3
Nf3 f5 d3 d5
Nf3 f5 d3 d5 c4
Nf3 f5 d3 d5 c4 c6
Nf3 f5 d3 d5 c4 e6
Nf3 f5 d3 d5 d4
Nf3 f5 d3 d5 e4
Nf3 f5 d3 d5 g3
Nf3 f5 d3 d6
Nf3 f5 d3 d6 Nc3
Nf3 f5 d3 d6 c4
Nf3 f5 d3 d6 e4
Nf3 f5 d3 d6 e4 Nc6
Nf3 f5 d3 d6 e4 Nf6
Nf3 f5 d3 d6 e4 e5
Nf3 f5 d3 d6 e4 g6
Nf3 f5 d3 d6 g3
Nf3 f5 d3 d6 g3 Nf6
Nf3 f5 d3 d6 g3 e5
Nf3 f5 d3 g6
Nf3 f5 d4
Nf3 f5 d4 Nf6
Nf3 f5 d4 Nf6 Bf4
Nf3 f5 d4 Nf6 Bf4 b6
Nf3 f5 d4 Nf6 Bf4 c6
Nf3 f5 d4 Nf6 Bf4 d6
Nf3 f5 d4 Nf6 Bf4 e6
Nf3 f5 d4 Nf6 Bf4 g6
Nf3 f5 d4 Nf6 Bg5
Nf3 f5 d4 Nf6 Bg5 Ne4
Nf3 f5 d4 Nf6 Bg5 c6
Nf3 f5 d4 Nf6 Bg5 d5
Nf3 f5 d4 Nf6 Bg5 e6
Nf3 f5 d4 Nf6 Bg5 g6
Nf3 f5 d4 Nf6 c4
Nf3 f5 d4 Nf6 c4 d6
Nf3 f5 d4 Nf6 c4 e6
Nf3 f5 d4 Nf6 c4 g6
Nf3 f5 d4 Nf6 e3
Nf3 f5 d4 Nf6 e3 e6
Nf3 f5 d4 Nf6 e3 g6
Nf3 f5 d4 Nf6 g3
Nf3 f5 d4 Nf6 g3 b6
Nf3 f5 d4 Nf6 g3 d6
Nf3 f5 d4 Nf6 g3 e6
Nf3 f5 d4 Nf6 g3 g6
Nf3 f5 d4 d6
Nf3 f5 d4 d6 Bf4
Nf3 f5 d4 d6 Nc3
Nf3 f5 d4 d6 Nc3 Nf6
Nf3 f5 d4 d6 Nc3 d5
Nf3 f5 d4 d6 Nc3 g6
Nf3 f5 d4 d6 b3
Nf3 f5 d4 d6 b3 Nf6
Nf3 f5 d4 d6 b3 e6
Nf3 f5 d4 d6 b3 g6
Nf3 f5 d4 d6 c4
Nf3 f5 d4 d6 c4 Nf6
Nf3 f5 d4 d6 c4 g6
Nf3 f5 d4 d6 g3
Nf3 f5 d4 d6 g3 Nf6
Nf3 f5 d4 d6 g3 g6
Nf3 f5 d4 e6
Nf3 f5 d4 e6 Bf4
Nf3 f5 d4 e6 Bf4 Nf6
Nf3 f5 d4 e6 Bg5
Nf3 f5 d4 e6 Bg5 Be7
Nf3 f5 d4 e6 Bg5 Nf6
Nf3 f5 d4 e6 c4
Nf3 f5 d4 e6 c4 Nf6
Nf3 f5 d4 e6 c4 d5
Nf3 f5 d4 e6 d5
Nf3 f5 d4 e6 d5 Bb4+
Nf3 f5 d4 e6 d5 Bd6
Nf3 f5 d4 e6 d5 Be7
Nf3 f5 d4 e6 d5 Nf6
Nf3 f5 d4 e6 d5 exd5
Nf3 f5 d4 e6 g3
Nf3 f5 d4 e6 g3 Nf6
Nf3 f5 d4 e6 g3 b6
Nf3 f5 d4 e6 g3 d5
Nf3 f5 d4 g6
Nf3 f5 d4 g6 Bf4
Nf3 f5 d4 g6 Nc3
Nf3 f5 d4 g6 c4
Nf3 f5 d4 g6 c4 Bg7
Nf3 f5 d4 g6 c4 Nf6
Nf3 f5 d4 g6 c4 d6
Nf3 f5 d4 g6 g3
Nf3 f5 d4 g6 g3 Bg7
Nf3 f5 d4 g6 g3 Nf6
Nf3 f5 d4 g6 h4
Nf3 f5 d4 g6 h4 Bg7
Nf3 f5 d4 g6 h4 Nf6
Nf3 f5 g3
Nf3 f5 g3 Nf6
Nf3 f5 g3 Nf6 Bg2
Nf3 f5 g3 Nf6 Bg2 d6
Nf3 f5 g3 Nf6 Bg2 e6
Nf3 f5 g3 Nf6 Bg2 g6
Nf3 f5 g3 Nf6 c4
Nf3 f5 g3 Nf6 c4 b6
Nf3 f5 g3 Nf6 c4 d6
Nf3 f5 g3 Nf6 c4 e6
Nf3 f5 g3 Nf6 c4 g6
Nf3 f5 g3 Nf6 d4
Nf3 f5 g3 Nf6 d4 b6
Nf3 f5 g3 Nf6 d4 d6
Nf3 f5 g3 Nf6 d4 e6
Nf3 f5 g3 Nf6 d4 g6
Nf3 f5 g3 b6
Nf3 f5 g3 b6 Bg2
Nf3 f5 g3 b6 Bg2 Bb7
Nf3 f5 g3 d6
Nf3 f5 g3 d6 Bg2
Nf3 f5 g3 d6 Bg2 Nf6
Nf3 f5 g3 d6 Bg2 e5
Nf3 f5 g3 d6 c4
Nf3 f5 g3 d6 d4
Nf3 f5 g3 d6 d4 Nf6
Nf3 f5 g3 d6 d4 g6
Nf3 f5 g3 g6
Nf3 f5 g3 g6 Bg2
Nf3 f5 g3 g6 Bg2 Bg7
Nf3 f5 g3 g6 Bg2 Nf6
Nf3 f5 g3 g6 c4
Nf3 f5 g3 g6 d4
Nf3 g6
Nf3 g6 c4
Nf3 g6 c4 Bg7
Nf3 g6 c4 Bg7 Nc3
Nf3 g6 c4 Bg7 Nc3 Nf6
Nf3 g6 c4 Bg7 Nc3 c5
Nf3 g6 c4 Bg7 Nc3 d6
Nf3 g6 c4 Bg7 Nc3 e5
Nf3 g6 c4 Bg7 Nc3 f5
Nf3 g6 c4 Bg7 d4
Nf3 g6 c4 Bg7 d4 Nf6
Nf3 g6 c4 Bg7 d4 c5
Nf3 g6 c4 Bg7 d4 d6
Nf3 g6 c4 Bg7 d4 e6
Nf3 g6 c4 Bg7 d4 f5
Nf3 g6 c4 Bg7 e4
Nf3 g6 c4 Bg7 e4 c5
Nf3 g6 c4 Bg7 e4 d6
Nf3 g6 c4 Bg7 e4 e5
Nf3 g6 c4 Bg7 g3
Nf3 g6 c4 Bg7 g3 Nf6
Nf3 g6 c4 Bg7 g3 c5
Nf3 g6 c4 Bg7 g3 d6
Nf3 g6 c4 Bg7 g3 e5
Nf3 g6 c4 Bg7 g3 f5
Nf3 g6 c4 Nf6
Nf3 g6 c4 Nf6 Nc3
Nf3 g6 c4 Nf6 Nc3 Bg7
Nf3 g6 c4 Nf6 Nc3 c5
Nf3 g6 c4 Nf6 Nc3 d5
Nf3 g6 c4 Nf6 b3
Nf3 g6 c4 Nf6 b3 Bg7
Nf3 g6 c4 Nf6 b3 d6
Nf3 g6 c4 Nf6 b4
Nf3 g6 c4 Nf6 b4 Bg7
Nf3 g6 c4 Nf6 b4 a5
Nf3 g6 c4 Nf6 d4
Nf3 g6 c4 Nf6 d4 Bg7
Nf3 g6 c4 Nf6 d4 c5
Nf3 g6 c4 Nf6 g3
Nf3 g6 c4 Nf6 g3 Bg7
Nf3 g6 c4 Nf6 g3 c5
Nf3 g6 c4 Nf6 g3 c6
Nf3 g6 c4 c5
Nf3 g6 c4 c5 Nc3
Nf3 g6 c4 c5 Nc3 Bg7
Nf3 g6 c4 c5 Nc3 Nc6
Nf3 g6 c4 c5 d4
Nf3 g6 c4 c5 d4 Bg7
Nf3 g6 c4 c5 d4 Nf6
Nf3 g6 c4 c5 d4 cxd4
Nf3 g6 c4 c5 e3
Nf3 g6 c4 c5 e3 Bg7
Nf3 g6 c4 c5 e3 Nf6
Nf3 g6 c4 c5 e4
Nf3 g6 c4 c5 e4 Bg7
Nf3 g6 c4 c5 e4 Nc6
Nf3 g6 c4 c5 e4 d6
Nf3 g6 c4 c5 g3
Nf3 g6 c4 c5 g3 Bg7
Nf3 g6 c4 c5 g3 Nc6
Nf3 g6 c4 c5 g3 b6
Nf3 g6 c4 f5
Nf3 g6 c4 f5 Nc3
Nf3 g6 c4 f5 Nc3 Bg7
Nf3 g6 c4 f5 Nc3 Nf6
Nf3 g6 c4 f5 d4
Nf3 g6 c4 f5 g3
Nf3 g6 c4 f5 g3 Bg7
Nf3 g6 c4 f5 g3 Nf6
Nf3 g6 d4
Nf3 g6 d4 Bg7
Nf3 g6 d4 Bg7 Bf4
Nf3 g6 d4 Bg7 Bf4 Nf6
Nf3 g6 d4 Bg7 Bf4 c5
Nf3 g6 d4 Bg7 Bf4 d6
Nf3 g6 d4 Bg7 Bf4 f5
Nf3 g6 d4 Bg7 c3
Nf3 g6 d4 Bg7 c3 Nf6
Nf3 g6 d4 Bg7 c3 c5
Nf3 g6 d4 Bg7 c3 d5
Nf3 g6 d4 Bg7 c3 d6
Nf3 g6 d4 Bg7 c3 f5
Nf3 g6 d4 Bg7 c4
Nf3 g6 d4 Bg7 c4 Nf6
Nf3 g6 d4 Bg7 c4 c5
Nf3 g6 d4 Bg7 c4 d6
Nf3 g6 d4 Bg7 c4 e6
Nf3 g6 d4 Bg7 c4 f5
Nf3 g6 d4 Bg7 e4
Nf3 g6 d4 Bg7 e4 c5
Nf3 g6 d4 Bg7 e4 c6
Nf3 g6 d4 Bg7 e4 d6
Nf3 g6 d4 Bg7 g3
Nf3 g6 d4 Bg7 g3 Nf6
Nf3 g6 d4 Bg7 g3 c5
Nf3 g6 d4 Bg7 g3 d5
Nf3 g6 d4 Bg7 g3 d6
Nf3 g6 d4 Bg7 g3 f5
Nf3 g6 d4 Nf6
Nf3 g6 d4 Nf6 Bf4
Nf3 g6 d4 Nf6 Bf4 Bg7
Nf3 g6 d4 Nf6 Bf4 c5
Nf3 g6 d4 Nf6 Bf4 d6
Nf3 g6 d4 Nf6 Bg5
Nf3 g6 d4 Nf6 Bg5 Bg7
Nf3 g6 d4 Nf6 Bg5 Ne4
Nf3 g6 d4 Nf6 Nc3
Nf3 g6 d4 Nf6 Nc3 Bg7
Nf3 g6 d4 Nf6 Nc3 c5
Nf3 g6 d4 Nf6 Nc3 d5
Nf3 g6 d4 Nf6 Nc3 d6
Nf3 g6 d4 Nf6 c4
Nf3 g6 d4 Nf6 c4 Bg7
Nf3 g6 d4 Nf6 c4 c5
Nf3 g6 d4 Nf6 g3
Nf3 g6 d4 Nf6 g3 Bg7
Nf3 g6 d4 Nf6 g3 c5
Nf3 g6 d4 Nf6 g3 d5
Nf3 g6 d4 d6
Nf3 g6 d4 d6 Bf4
Nf3 g6 d4 d6 Bf4 Bg7
Nf3 g6 d4 d6 Bf4 Nf6
Nf3 g6 d4 d6 c3
Nf3 g6 d4 d6 c3 Bg7
Nf3 g6 d4 d6 c3 Nf6
Nf3 g6 d4 d6 c4
Nf3 g6 d4 d6 c4 Bg7
Nf3 g6 d4 d6 c4 Nd7
Nf3 g6 d4 d6 c4 Nf6
Nf3 g6 d4 d6 c4 f5
Nf3 g6 d4 d6 e4
Nf3 g6 d4 d6 e4 Bg7
Nf3 g6 d4 d6 e4 Nf6
Nf3 g6 d4 d6 g3
Nf3 g6 d4 d6 g3 Bg7
Nf3 g6 d4 d6 g3 Nf6
Nf3 g6 d4 d6 g3 f5
Nf3 g6 d4 f5
Nf3 g6 d4 f5 Bf4
Nf3 g6 d4 f5 Nc3
Nf3 g6 d4 f5 c4
Nf3 g6 d4 f5 c4 Bg7
Nf3 g6 d4 f5 c4 Nf6
Nf3 g6 d4 f5 c4 d6
Nf3 g6 d4 f5 g3
Nf3 g6 d4 f5 g3 Bg7
Nf3 g6 d4 f5 g3 Nf6
Nf3 g6 d4 f5 h4
Nf3 g6 d4 f5 h4 Bg7
Nf3 g6 d4 f5 h4 Nf6
Nf3 g6 e4
Nf3 g6 e4 Bg7
Nf3 g6 e4 Bg7 Bc4
Nf3 g6 e4 Bg7 Bc4 c5
Nf3 g6 e4 Bg7 Bc4 c6
Nf3 g6 e4 Bg7 Bc4 d6
Nf3 g6 e4 Bg7 Bc4 e6
Nf3 g6 e4 Bg7 Nc3
Nf3 g6 e4 Bg7 d3
Nf3 g6 e4 Bg7 d3 c5
Nf3 g6 e4 Bg7 d3 d6
Nf3 g6 e4 Bg7 d3 e5
Nf3 g6 e4 Bg7 d4
Nf3 g6 e4 Bg7 d4 c5
Nf3 g6 e4 Bg7 d4 c6
Nf3 g6 e4 Bg7 d4 d6
Nf3 g6 e4 Bg7 g3
Nf3 g6 e4 Bg7 g3 c5
Nf3 g6 e4 Bg7 g3 c6
Nf3 g6 e4 Bg7 g3 d5
Nf3 g6 e4 Bg7 g3 d6
Nf3 g6 e4 Bg7 g3 e5
Nf3 g6 e4 Nf6
Nf3 g6 e4 Nf6 Nc3
Nf3 g6 e4 Nf6 e5
Nf3 g6 e4 Nf6 e5 Nd5
Nf3 g6 e4 Nf6 e5 Nh5
Nf3 g6 e4 c5
Nf3 g6 e4 c5 Bc4
Nf3 g6 e4 c5 Bc4 Bg7
Nf3 g6 e4 c5 Bc4 Nc6
Nf3 g6 e4 c5 Bc4 Nf6
Nf3 g6 e4 c5 Nc3
Nf3 g6 e4 c5 Nc3 Bg7
Nf3 g6 e4 c5 Nc3 Nc6
Nf3 g6 e4 c5 c3
Nf3 g6 e4 c5 c3 Bg7
Nf3 g6 e4 c5 c3 Nf6
Nf3 g6 e4 c5 c3 d5
Nf3 g6 e4 c5 c4
Nf3 g6 e4 c5 c4 Bg7
Nf3 g6 e4 c5 c4 Nc6
Nf3 g6 e4 c5 c4 d6
Nf3 g6 e4 c5 d4
Nf3 g6 e4 c5 d4 Bg7
Nf3 g6 e4 c5 d4 cxd4
Nf3 g6 e4 c6
Nf3 g6 e4 c6 Nc3
Nf3 g6 e4 c6 c4
Nf3 g6 e4 c6 d3
Nf3 g6 e4 c6 d4
Nf3 g6 e4 c6 d4 Bg7
Nf3 g6 e4 c6 d4 d5
Nf3 g6 e4 c6 d4 d6
Nf3 g6 e4 d6
Nf3 g6 e4 d6 Bc4
Nf3 g6 e4 d6 c4
Nf3 g6 e4 d6 c4 Bg4
Nf3 g6 e4 d6 c4 Bg7
Nf3 g6 e4 d6 c4 c5
Nf3 g6 e4 d6 c4 e5
Nf3 g6 e4 d6 d3
Nf3 g6 e4 d6 d4
Nf3 g6 e4 d6 d4 Bg7
Nf3 g6 e4 d6 d4 Nf6
Nf3 g6 e4 d6 g3
Nf3 g6 g3
Nf3 g6 g3 Bg7
Nf3 g6 g3 Bg7 Bg2
Nf3 g6 g3 Bg7 Bg2 Nf6
Nf3 g6 g3 Bg7 Bg2 c5
Nf3 g6 g3 Bg7 Bg2 d5
Nf3 g6 g3 Bg7 Bg2 d6
Nf3 g6 g3 Bg7 Bg2 e5
Nf3 g6 g3 Bg7 c4
Nf3 g6 g3 Bg7 c4 Nf6
Nf3 g6 g3 Bg7 c4 c5
Nf3 g6 g3 Bg7 c4 d6
Nf3 g6 g3 Bg7 c4 e5
Nf3 g6 g3 Bg7 c4 f5
Nf3 g6 g3 Bg7 d4
Nf3 g6 g3 Bg7 d4 Nf6
Nf3 g6 g3 Bg7 d4 c5
Nf3 g6 g3 Bg7 d4 d5
Nf3 g6 g3 Bg7 d4 d6
Nf3 g6 g3 Bg7 d4 f5
Nf3 g6 g3 c5
Nf3 g6 g3 c5 Bg2
Nf3 g6 g3 c5 Bg2 Bg7
Nf3 g6 g3 c5 Bg2 Nc6
Nf3 g6 g3 c5 c3
Nf3 g6 g3 c5 c3 Bg7
Nf3 g6 g3 c5 c3 Nf6
Nf3 g6 g3 c5 c3 b6
Nf3 g6 g3 c5 c4
Nf3 g6 g3 c5 c4 Bg7
Nf3 g6 g3 c5 c4 Nc6
Nf3 g6 g3 c5 c4 b6
Nf3 g6 g3 c5 d4
c4
c4 Nf6
c4 Nf6 Nc3
c4 Nf6 Nc3 c5
c4 Nf6 Nc3 c5 Nf3
c4 Nf6 Nc3 c5 Nf3 Nc6
c4 Nf6 Nc3 c5 Nf3 b6
c4 Nf6 Nc3 c5 Nf3 d5
c4 Nf6 Nc3 c5 Nf3 e6
c4 Nf6 Nc3 c5 Nf3 g6
c4 Nf6 Nc3 c5 e4
c4 Nf6 Nc3 c5 e4 Nc6
c4 Nf6 Nc3 c5 e4 d6
c4 Nf6 Nc3 c5 e4 e5
c4 Nf6 Nc3 c5 e4 e6
c4 Nf6 Nc3 c5 g3
c4 Nf6 Nc3 c5 g3 Nc6
c4 Nf6 Nc3 c5 g3 d5
c4 Nf6 Nc3 c5 g3 e6
c4 Nf6 Nc3 c5 g3 g6
c4 Nf6 Nc3 d5
c4 Nf6 Nc3 d5 cxd5
c4 Nf6 Nc3 d5 cxd5 Nxd5
c4 Nf6 Nc3 d5 d4
c4 Nf6 Nc3 d5 d4 Bf5
c4 Nf6 Nc3 d5 d4 c6
c4 Nf6 Nc3 d5 d4 dxc4
c4 Nf6 Nc3 d5 d4 e6
c4 Nf6 Nc3 d5 d4 g6
c4 Nf6 Nc3 d5 e3
c4 Nf6 Nc3 d5 e3 e6
c4 Nf6 Nc3 d5 e3 g6
c4 Nf6 Nc3 e5
c4 Nf6 Nc3 e5 Nf3
c4 Nf6 Nc3 e5 Nf3 Nc6
c4 Nf6 Nc3 e5 Nf3 d6
c4 Nf6 Nc3 e5 Nf3 e4
c4 Nf6 Nc3 e5 e3
c4 Nf6 Nc3 e5 e3 Bb4
c4 Nf6 Nc3 e5 e3 Nc6
c4 Nf6 Nc3 e5 e3 c6
c4 Nf6 Nc3 e5 e3 d5
c4 Nf6 Nc3 e5 e3 d6
c4 Nf6 Nc3 e5 g3
c4 Nf6 Nc3 e5 g3 Bb4
c4 Nf6 Nc3 e5 g3 Bc5
c4 Nf6 Nc3 e5 g3 Nc6
c4 Nf6 Nc3 e5 g3 c6
c4 Nf6 Nc3 e5 g3 d5
c4 Nf6 Nc3 e6
c4 Nf6 Nc3 e6 Nf3
c4 Nf6 Nc3 e6 Nf3 Bb4
c4 Nf6 Nc3 e6 Nf3 b6
c4 Nf6 Nc3 e6 Nf3 c5
c4 Nf6 Nc3 e6 Nf3 d5
c4 Nf6 Nc3 e6 d4
c4 Nf6 Nc3 e6 d4 Bb4
c4 Nf6 Nc3 e6 d4 c5
c4 Nf6 Nc3 e6 d4 d5
c4 Nf6 Nc3 e6 e4
c4 Nf6 Nc3 e6 e4 Nc6
c4 Nf6 Nc3 e6 e4 c5
c4 Nf6 Nc3 e6 e4 d5
c4 Nf6 Nc3 e6 e4 d6
c4 Nf6 Nc3 e6 e4 e5
c4 Nf6 Nc3 e6 g3
c4 Nf6 Nc3 e6 g3 Bb4
c4 Nf6 Nc3 e6 g3 Be7
c4 Nf6 Nc3 e6 g3 c5
c4 Nf6 Nc3 e6 g3 d5
c4 Nf6 Nc3 g6
c4 Nf6 Nc3 g6 Nf3
c4 Nf6 Nc3 g6 Nf3 Bg7
c4 Nf6 Nc3 g6 Nf3 c5
c4 Nf6 Nc3 g6 Nf3 d5
c4 Nf6 Nc3 g6 d4
c4 Nf6 Nc3 g6 d4 Bg7
c4 Nf6 Nc3 g6 d4 d5
c4 Nf6 Nc3 g6 e4
c4 Nf6 Nc3 g6 e4 Bg7
c4 Nf6 Nc3 g6 e4 c5
c4 Nf6 Nc3 g6 e4 d6
c4 Nf6 Nc3 g6 e4 e5
c4 Nf6 Nc3 g6 g3
c4 Nf6 Nc3 g6 g3 Bg7
c4 Nf6 Nc3 g6 g3 c5
c4 Nf6 Nc3 g6 g3 c6
c4 Nf6 Nc3 g6 g3 d5
c4 Nf6 Nf3
c4 Nf6 Nf3 b6
c4 Nf6 Nf3 b6 Nc3
c4 Nf6 Nf3 b6 Nc3 Bb7
c4 Nf6 Nf3 b6 Nc3 c5
c4 Nf6 Nf3 b6 Nc3 e6
c4 Nf6 Nf3 b6 d4
c4 Nf6 Nf3 b6 d4 Bb7
c4 Nf6 Nf3 b6 d4 e6
c4 Nf6 Nf3 b6 g3
c4 Nf6 Nf3 b6 g3 Bb7
c4 Nf6 Nf3 b6 g3 c5
c4 Nf6 Nf3 b6 g3 e6
c4 Nf6 Nf3 c5
c4 Nf6 Nf3 c5 Nc3
c4 Nf6 Nf3 c5 Nc3 Nc6
c4 Nf6 Nf3 c5 Nc3 b6
c4 Nf6 Nf3 c5 Nc3 d5
c4 Nf6 Nf3 c5 Nc3 e6
c4 Nf6 Nf3 c5 Nc3 g6
c4 Nf6 Nf3 c5 b3
c4 Nf6 Nf3 c5 b3 Nc6
c4 Nf6 Nf3 c5 b3 b6
c4 Nf6 Nf3 c5 b3 d5
c4 Nf6 Nf3 c5 b3 e6
c4 Nf6 Nf3 c5 b3 g6
c4 Nf6 Nf3 c5 d4
c4 Nf6 Nf3 c5 d4 cxd4
c4 Nf6 Nf3 c5 d4 e6
c4 Nf6 Nf3 c5 d4 g6
c4 Nf6 Nf3 c5 e3
c4 Nf6 Nf3 c5 e3 Nc6
c4 Nf6 Nf3 c5 e3 b6
c4 Nf6 Nf3 c5 e3 d5
c4 Nf6 Nf3 c5 e3 e6
c4 Nf6 Nf3 c5 e3 g6
c4 Nf6 Nf3 c5 g3
c4 Nf6 Nf3 c5 g3 Nc6
c4 Nf6 Nf3 c5 g3 b6
c4 Nf6 Nf3 c5 g3 d5
c4 Nf6 Nf3 c5 g3 e6
c4 Nf6 Nf3 c5 g3 g6
c4 Nf6 Nf3 c6
c4 Nf6 Nf3 c6 Nc3
c4 Nf6 Nf3 c6 Nc3 d5
c4 Nf6 Nf3 c6 Nc3 d6
c4 Nf6 Nf3 c6 b3
c4 Nf6 Nf3 c6 b3 d5
c4 Nf6 Nf3 c6 b3 d6
c4 Nf6 Nf3 c6 b3 g6
c4 Nf6 Nf3 c6 d4
c4 Nf6 Nf3 c6 d4 b5
c4 Nf6 Nf3 c6 d4 d5
c4 Nf6 Nf3 c6 d4 d6
c4 Nf6 Nf3 c6 d4 g6
c4 Nf6 Nf3 c6 e3
c4 Nf6 Nf3 c6 e3 d5
c4 Nf6 Nf3 c6 e3 g6
c4 Nf6 Nf3 c6 g3
c4 Nf6 Nf3 c6 g3 d5
c4 Nf6 Nf3 c6 g3 d6
c4 Nf6 Nf3 c6 g3 g6
c4 Nf6 Nf3 e6
c4 Nf6 Nf3 e6 Nc3
c4 Nf6 Nf3 e6 Nc3 Bb4
c4 Nf6 Nf3 e6 Nc3 b6
c4 Nf6 Nf3 e6 Nc3 c5
c4 Nf6 Nf3 e6 Nc3 d5
c4 Nf6 Nf3 e6 b3
c4 Nf6 Nf3 e6 b3 Be7
c4 Nf6 Nf3 e6 b3 b6
c4 Nf6 Nf3 e6 b3 c5
c4 Nf6 Nf3 e6 b3 d5
c4 Nf6 Nf3 e6 d4
c4 Nf6 Nf3 e6 d4 Bb4+
c4 Nf6 Nf3 e6 d4 b6
c4 Nf6 Nf3 e6 d4 c5
c4 Nf6 Nf3 e6 d4 d5
c4 Nf6 Nf3 e6 e3
c4 Nf6 Nf3 e6 e3 Be7
c4 Nf6 Nf3 e6 e3 b6
c4 Nf6 Nf3 e6 e3 c5
c4 Nf6 Nf3 e6 e3 d5
c4 Nf6 Nf3 e6 g3
c4 Nf6 Nf3 e6 g3 Be7
c4 Nf6 Nf3 e6 g3 a6
c4 Nf6 Nf3 e6 g3 b6
c4 Nf6 Nf3 e6 g3 c5
c4 Nf6 Nf3 e6 g3 d5
c4 Nf6 Nf3 g6
c4 Nf6 Nf3 g6 Nc3
c4 Nf6 Nf3 g6 Nc3 Bg7
c4 Nf6 Nf3 g6 Nc3 c5
c4 Nf6 Nf3 g6 Nc3 d5
c4 Nf6 Nf3 g6 b3
c4 Nf6 Nf3 g6 b3 Bg7
c4 Nf6 Nf3 g6 b3 d6
c4 Nf6 Nf3 g6 b4
c4 Nf6 Nf3 g6 b4 Bg7
c4 Nf6 Nf3 g6 b4 a5
c4 Nf6 Nf3 g6 d4
c4 Nf6 Nf3 g6 d4 Bg7
c4 Nf6 Nf3 g6 d4 c5
c4 Nf6 Nf3 g6 g3
c4 Nf6 Nf3 g6 g3 Bg7
c4 Nf6 Nf3 g6 g3 c5
c4 Nf6 Nf3 g6 g3 c6
c4 Nf6 d4
c4 Nf6 d4 c5
c4 Nf6 d4 c5 Nf3
c4 Nf6 d4 c5 Nf3 cxd4
c4 Nf6 d4 c5 Nf3 e6
c4 Nf6 d4 c5 Nf3 g6
c4 Nf6 d4 c5 d5
c4 Nf6 d4 c5 d5 b5
c4 Nf6 d4 c5 d5 d6
c4 Nf6 d4 c5 d5 e5
c4 Nf6 d4 c5 d5 e6
c4 Nf6 d4 c5 d5 g6
c4 Nf6 d4 c5 e3
c4 Nf6 d4 c5 e3 b6
c4 Nf6 d4 c5 e3 cxd4
c4 Nf6 d4 c5 e3 e6
c4 Nf6 d4 c5 e3 g6
c4 Nf6 d4 d6
c4 Nf6 d4 d6 Nc3
c4 Nf6 d4 d6 Nc3 Bf5
c4 Nf6 d4 d6 Nc3 Nbd7
c4 Nf6 d4 d6 Nc3 c6
c4 Nf6 d4 d6 Nc3 e5
c4 Nf6 d4 d6 Nc3 g6
c4 Nf6 d4 d6 Nf3
c4 Nf6 d4 d6 Nf3 Bf5
c4 Nf6 d4 d6 Nf3 Bg4
c4 Nf6 d4 d6 Nf3 Nbd7
c4 Nf6 d4 d6 Nf3 c6
c4 Nf6 d4 d6 Nf3 g6
c4 Nf6 d4 d6 g3
c4 Nf6 d4 d6 g3 Nbd7
c4 Nf6 d4 d6 g3 c6
c4 Nf6 d4 d6 g3 e5
c4 Nf6 d4 d6 g3 g6
c4 Nf6 d4 e6
c4 Nf6 d4 e6 Nc3
c4 Nf6 d4 e6 Nc3 Bb4
c4 Nf6 d4 e6 Nc3 c5
c4 Nf6 d4 e6 Nc3 d5
c4 Nf6 d4 e6 Nf3
c4 Nf6 d4 e6 Nf3 Bb4+
c4 Nf6 d4 e6 Nf3 b6
c4 Nf6 d4 e6 Nf3 c5
c4 Nf6 d4 e6 Nf3 d5
c4 Nf6 d4 e6 g3
c4 Nf6 d4 e6 g3 Bb4+
c4 Nf6 d4 e6 g3 c5
c4 Nf6 d4 e6 g3 d5
c4 Nf6 d4 g6
c4 Nf6 d4 g6 Nc3
c4 Nf6 d4 g6 Nc3 Bg7
c4 Nf6 d4 g6 Nc3 d5
c4 Nf6 d4 g6 Nf3
c4 Nf6 d4 g6 Nf3 Bg7
c4 Nf6 d4 g6 Nf3 c5
c4 Nf6 d4 g6 f3
c4 Nf6 d4 g6 f3 Bg7
c4 Nf6 d4 g6 f3 Nc6
c4 Nf6 d4 g6 f3 c5
c4 Nf6 d4 g6 f3 d5
c4 Nf6 d4 g6 f3 e6
c4 Nf6 d4 g6 g3
c4 Nf6 d4 g6 g3 Bg7
c4 Nf6 d4 g6 g3 c5
c4 Nf6 d4 g6 g3 c6
c4 Nf6 d4 g6 g3 d5
c4 Nf6 g3
c4 Nf6 g3 c5
c4 Nf6 g3 c5 Bg2
c4 Nf6 g3 c5 Bg2 Nc6
c4 Nf6 g3 c5 Bg2 d5
c4 Nf6 g3 c5 Bg2 e6
c4 Nf6 g3 c5 Bg2 g6
c4 Nf6 g3 c5 Nc3
c4 Nf6 g3 c5 Nc3 Nc6
c4 Nf6 g3 c5 Nc3 d5
c4 Nf6 g3 c5 Nc3 e6
c4 Nf6 g3 c5 Nc3 g6
c4 Nf6 g3 c6
c4 Nf6 g3 c6 Bg2
c4 Nf6 g3 c6 Bg2 d5
c4 Nf6 g3 c6 Bg2 e5
c4 Nf6 g3 c6 Nf3
c4 Nf6 g3 c6 Nf3 d5
c4 Nf6 g3 c6 Nf3 d6
c4 Nf6 g3 c6 Nf3 g6
c4 Nf6 g3 c6 b3
c4 Nf6 g3 c6 b3 d5
c4 Nf6 g3 c6 b3 e5
c4 Nf6 g3 c6 b3 g6
c4 Nf6 g3 e5
c4 Nf6 g3 e5 Bg2
c4 Nf6 g3 e5 Bg2 Bc5
c4 Nf6 g3 e5 Bg2 Nc6
c4 Nf6 g3 e5 Bg2 c6
c4 Nf6 g3 e5 Bg2 d5
c4 Nf6 g3 e5 Bg2 h6
c4 Nf6 g3 e5 Nc3
c4 Nf6 g3 e5 Nc3 Bb4
c4 Nf6 g3 e5 Nc3 Bc5
c4 Nf6 g3 e5 Nc3 Nc6
c4 Nf6 g3 e5 Nc3 c6
c4 Nf6 g3 e5 Nc3 d5
c4 Nf6 g3 e6
c4 Nf6 g3 e6 Bg2
c4 Nf6 g3 e6 Bg2 Be7
c4 Nf6 g3 e6 Bg2 c5
c4 Nf6 g3 e6 Bg2 d5
c4 Nf6 g3 e6 Nf3
c4 Nf6 g3 e6 Nf3 Be7
c4 Nf6 g3 e6 Nf3 a6
c4 Nf6 g3 e6 Nf3 b6
c4 Nf6 g3 e6 Nf3 c5
c4 Nf6 g3 e6 Nf3 d5
c4 Nf6 g3 g6
c4 Nf6 g3 g6 Bg2
c4 Nf6 g3 g6 Bg2 Bg7
c4 Nf6 g3 g6 Bg2 c5
c4 Nf6 g3 g6 Bg2 d5
c4 Nf6 g3 g6 Nc3
c4 Nf6 g3 g6 Nc3 Bg7
c4 Nf6 g3 g6 Nc3 c5
c4 Nf6 g3 g6 Nc3 c6
c4 Nf6 g3 g6 Nc3 d5
c4 Nf6 g3 g6 b3
c4 Nf6 g3 g6 b3 Bg7
c4 c5
c4 c5 Nc3
c4 c5 Nc3 Nc6
c4 c5 Nc3 Nc6 Nf3
c4 c5 Nc3 Nc6 Nf3 Nd4
c4 c5 Nc3 Nc6 Nf3 Nf6
c4 c5 Nc3 Nc6 Nf3 e5
c4 c5 Nc3 Nc6 Nf3 e6
c4 c5 Nc3 Nc6 Nf3 g6
c4 c5 Nc3 Nc6 e3
c4 c5 Nc3 Nc6 e3 Nf6
c4 c5 Nc3 Nc6 e3 e5
c4 c5 Nc3 Nc6 e3 e6
c4 c5 Nc3 Nc6 e3 g6
c4 c5 Nc3 Nc6 g3
c4 c5 Nc3 Nc6 g3 Nf6
c4 c5 Nc3 Nc6 g3 e5
c4 c5 Nc3 Nc6 g3 g6
c4 c5 Nc3 Nf6
c4 c5 Nc3 Nf6 Nf3
c4 c5 Nc3 Nf6 Nf3 Nc6
c4 c5 Nc3 Nf6 Nf3 b6
c4 c5 Nc3 Nf6 Nf3 d5
c4 c5 Nc3 Nf6 Nf3 e6
c4 c5 Nc3 Nf6 Nf3 g6
c4 c5 Nc3 Nf6 e4
c4 c5 Nc3 Nf6 e4 Nc6
c4 c5 Nc3 Nf6 e4 d6
c4 c5 Nc3 Nf6 e4 e5
c4 c5 Nc3 Nf6 e4 e6
c4 c5 Nc3 Nf6 g3
c4 c5 Nc3 Nf6 g3 Nc6
c4 c5 Nc3 Nf6 g3 d5
c4 c5 Nc3 Nf6 g3 e6
c4 c5 Nc3 Nf6 g3 g6
c4 c5 Nc3 b6
c4 c5 Nc3 b6 Nf3
c4 c5 Nc3 b6 Nf3 Bb7
c4 c5 Nc3 b6 Nf3 Nf6
c4 c5 Nc3 b6 Nf3 e6
c4 c5 Nc3 b6 d3
c4 c5 Nc3 b6 e3
c4 c5 Nc3 b6 e4
c4 c5 Nc3 b6 e4 Bb7
c4 c5 Nc3 b6 e4 Nc6
c4 c5 Nc3 b6 e4 d6
c4 c5 Nc3 b6 e4 e6
c4 c5 Nc3 b6 g3
c4 c5 Nc3 b6 g3 Bb7
c4 c5 Nc3 e6
c4 c5 Nc3 e6 Nf3
c4 c5 Nc3 e6 Nf3 Nc6
c4 c5 Nc3 e6 Nf3 Nf6
c4 c5 Nc3 e6 Nf3 a6
c4 c5 Nc3 e6 Nf3 b6
c4 c5 Nc3 e6 Nf3 d5
c4 c5 Nc3 e6 e3
c4 c5 Nc3 e6 e4
c4 c5 Nc3 e6 e4 Nc6
c4 c5 Nc3 e6 e4 Nf6
c4 c5 Nc3 e6 e4 a6
c4 c5 Nc3 e6 e4 b6
c4 c5 Nc3 e6 e4 d6
c4 c5 Nc3 e6 g3
c4 c5 Nc3 g6
c4 c5 Nc3 g6 Nf3
c4 c5 Nc3 g6 Nf3 Bg7
c4 c5 Nc3 g6 Nf3 Nc6
c4 c5 Nc3 g6 d4
c4 c5 Nc3 g6 d4 Bg7
c4 c5 Nc3 g6 d4 cxd4
c4 c5 Nc3 g6 e3
c4 c5 Nc3 g6 e3 Bg7
c4 c5 Nc3 g6 e3 Nf6
c4 c5 Nc3 g6 g3
c4 c5 Nc3 g6 g3 Bg7
c4 c5 Nc3 g6 g3 Nc6
c4 c5 Nf3
c4 c5 Nf3 Nc6
c4 c5 Nf3 Nc6 Nc3
c4 c5 Nf3 Nc6 Nc3 Nd4
c4 c5 Nf3 Nc6 Nc3 Nf6
c4 c5 Nf3 Nc6 Nc3 e5
c4 c5 Nf3 Nc6 Nc3 e6
c4 c5 Nf3 Nc6 Nc3 g6
c4 c5 Nf3 Nc6 b3
c4 c5 Nf3 Nc6 b3 Nf6
c4 c5 Nf3 Nc6 b3 d6
c4 c5 Nf3 Nc6 b3 e5
c4 c5 Nf3 Nc6 b3 e6
c4 c5 Nf3 Nc6 b3 g6
c4 c5 Nf3 Nc6 d4
c4 c5 Nf3 Nc6 d4 cxd4
c4 c5 Nf3 Nc6 e3
c4 c5 Nf3 Nc6 e3 Nf6
c4 c5 Nf3 Nc6 e3 d6
c4 c5 Nf3 Nc6 e3 e5
c4 c5 Nf3 Nc6 e3 e6
c4 c5 Nf3 Nc6 e3 g6
c4 c5 Nf3 Nc6 g3
c4 c5 Nf3 Nc6 g3 Nf6
c4 c5 Nf3 Nc6 g3 e5
c4 c5 Nf3 Nc6 g3 g6
c4 c5 Nf3 Nf6
c4 c5 Nf3 Nf6 Nc3
c4 c5 Nf3 Nf6 Nc3 Nc6
c4 c5 Nf3 Nf6 Nc3 b6
c4 c5 Nf3 Nf6 Nc3 d5
c4 c5 Nf3 Nf6 Nc3 e6
c4 c5 Nf3 Nf6 Nc3 g6
c4 c5 Nf3 Nf6 b3
c4 c5 Nf3 Nf6 b3 Nc6
c4 c5 Nf3 Nf6 b3 b6
c4 c5 Nf3 Nf6 b3 d5
c4 c5 Nf3 Nf6 b3 e6
c4 c5 Nf3 Nf6 b3 g6
c4 c5 Nf3 Nf6 d4
c4 c5 Nf3 Nf6 d4 cxd4
c4 c5 Nf3 Nf6 d4 e6
c4 c5 Nf3 Nf6 d4 g6
c4 c5 Nf3 Nf6 e3
c4 c5 Nf3 Nf6 e3 Nc6
c4 c5 Nf3 Nf6 e3 b6
c4 c5 Nf3 Nf6 e3 d5
c4 c5 Nf3 Nf6 e3 e6
c4 c5 Nf3 Nf6 e3 g6
c4 c5 Nf3 Nf6 g3
c4 c5 Nf3 Nf6 g3 Nc6
c4 c5 Nf3 Nf6 g3 b6
c4 c5 Nf3 Nf6 g3 d5
c4 c5 Nf3 Nf6 g3 e6
c4 c5 Nf3 Nf6 g3 g6
c4 c5 Nf3 b6
c4 c5 Nf3 b6 Nc3
c4 c5 Nf3 b6 Nc3 Bb7
c4 c5 Nf3 b6 Nc3 Nf6
c4 c5 Nf3 b6 Nc3 e6
c4 c5 Nf3 b6 d4
c4 c5 Nf3 b6 d4 cxd4
c4 c5 Nf3 b6 e3
c4 c5 Nf3 b6 e3 Bb7
c4 c5 Nf3 b6 e3 Nf6
c4 c5 Nf3 b6 e4
c4 c5 Nf3 b6 g3
c4 c5 Nf3 b6 g3 Bb7
c4 c5 Nf3 b6 g3 Nf6
c4 c5 Nf3 b6 g3 g6
c4 c5 Nf3 e6
c4 c5 Nf3 e6 Nc3
c4 c5 Nf3 e6 Nc3 Nc6
c4 c5 Nf3 e6 Nc3 Nf6
c4 c5 Nf3 e6 Nc3 a6
c4 c5 Nf3 e6 Nc3 b6
c4 c5 Nf3 e6 Nc3 d5
c4 c5 Nf3 e6 d4
c4 c5 Nf3 e6 d4 Nf6
c4 c5 Nf3 e6 d4 a6
c4 c5 Nf3 e6 d4 cxd4
c4 c5 Nf3 e6 d4 d5
c4 c5 Nf3 e6 e3
c4 c5 Nf3 e6 e3 Nc6
c4 c5 Nf3 e6 e3 Nf6
c4 c5 Nf3 e6 e3 d5
c4 c5 Nf3 e6 g3
c4 c5 Nf3 e6 g3 Nc6
c4 c5 Nf3 e6 g3 Nf6
c4 c5 Nf3 e6 g3 a6
c4 c5 Nf3 e6 g3 b6
c4 c5 Nf3 e6 g3 d5
c4 c5 Nf3 g6
c4 c5 Nf3 g6 Nc3
c4 c5 Nf3 g6 Nc3 Bg7
c4 c5 Nf3 g6 Nc3 Nc6
c4 c5 Nf3 g6 d4
c4 c5 Nf3 g6 d4 Bg7
c4 c5 Nf3 g6 d4 Nf6
c4 c5 Nf3 g6 d4 cxd4
c4 c5 Nf3 g6 e3
c4 c5 Nf3 g6 e3 Bg7
c4 c5 Nf3 g6 e3 Nf6
c4 c5 Nf3 g6 e4
c4 c5 Nf3 g6 e4 Bg7
c4 c5 Nf3 g6 e4 Nc6
c4 c5 Nf3 g6 e4 d6
c4 c5 Nf3 g6 g3
c4 c5 Nf3 g6 g3 Bg7
c4 c5 Nf3 g6 g3 Nc6
c4 c5 Nf3 g6 g3 b6
c4 c5 g3
c4 c5 g3 Nc6
c4 c5 g3 Nc6 Bg2
c4 c5 g3 Nc6 Bg2 Nf6
c4 c5 g3 Nc6 Bg2 e5
c4 c5 g3 Nc6 Bg2 g6
c4 c5 g3 Nc6 Nc3
c4 c5 g3 Nc6 Nc3 Nf6
c4 c5 g3 Nc6 Nc3 e5
c4 c5 g3 Nc6 Nc3 g6
c4 c5 g3 Nf6
c4 c5 g3 Nf6 Bg2
c4 c5 g3 Nf6 Bg2 Nc6
c4 c5 g3 Nf6 Bg2 d5
c4 c5 g3 Nf6 Bg2 e6
c4 c5 g3 Nf6 Bg2 g6
c4 c5 g3 Nf6 Nc3
c4 c5 g3 Nf6 Nc3 Nc6
c4 c5 g3 Nf6 Nc3 d5
c4 c5 g3 Nf6 Nc3 e6
c4 c5 g3 Nf6 Nc3 g6
c4 c5 g3 e6
c4 c5 g3 e6 Bg2
c4 c5 g3 e6 Bg2 Nc6
c4 c5 g3 e6 Bg2 Nf6
c4 c5 g3 e6 Bg2 a6
c4 c5 g3 e6 Bg2 d5
c4 c5 g3 e6 Nf3
c4 c5 g3 e6 Nf3 Nc6
c4 c5 g3 e6 Nf3 Nf6
c4 c5 g3 e6 Nf3 a6
c4 c5 g3 e6 Nf3 b6
c4 c5 g3 e6 Nf3 d5
c4 c5 g3 g6
c4 c5 g3 g6 Bg2
c4 c5 g3 g6 Bg2 Bg7
c4 c5 g3 g6 Bg2 Nc6
c4 c5 g3 g6 Nc3
c4 c5 g3 g6 Nc3 Bg7
c4 c5 g3 g6 Nc3 Nc6
c4 c6
c4 c6 Nc3
c4 c6 Nc3 Nf6
c4 c6 Nc3 Nf6 Nf3
c4 c6 Nc3 Nf6 Nf3 d5
c4 c6 Nc3 Nf6 Nf3 d6
c4 c6 Nc3 Nf6 d4
c4 c6 Nc3 Nf6 d4 d5
c4 c6 Nc3 Nf6 d4 d6
c4 c6 Nc3 Nf6 e4
c4 c6 Nc3 Nf6 e4 d5
c4 c6 Nc3 Nf6 e4 d6
c4 c6 Nc3 Nf6 e4 e5
c4 c6 Nc3 d5
c4 c6 Nc3 d5 cxd5
c4 c6 Nc3 d5 cxd5 cxd5
c4 c6 Nc3 d5 d4
c4 c6 Nc3 d5 d4 Nf6
c4 c6 Nc3 d5 d4 dxc4
c4 c6 Nc3 d5 d4 e5
c4 c6 Nc3 d5 d4 e6
c4 c6 Nc3 d5 e3
c4 c6 Nc3 d5 e3 Nf6
c4 c6 Nc3 d5 e3 e5
c4 c6 Nc3 d5 e3 e6
c4 c6 Nf3
c4 c6 Nf3 Nf6
c4 c6 Nf3 Nf6 Nc3
c4 c6 Nf3 Nf6 Nc3 d5
c4 c6 Nf3 Nf6 Nc3 d6
c4 c6 Nf3 Nf6 b3
c4 c6 Nf3 Nf6 b3 d5
c4 c6 Nf3 Nf6 b3 d6
c4 c6 Nf3 Nf6 b3 g6
c4 c6 Nf3 Nf6 d4
c4 c6 Nf3 Nf6 d4 b5
c4 c6 Nf3 Nf6 d4 d5
c4 c6 Nf3 Nf6 d4 d6
c4 c6 Nf3 Nf6 d4 g6
c4 c6 Nf3 Nf6 e3
c4 c6 Nf3 Nf6 e3 d5
c4 c6 Nf3 Nf6 e3 g6
c4 c6 Nf3 Nf6 g3
c4 c6 Nf3 Nf6 g3 d5
c4 c6 Nf3 Nf6 g3 d6
c4 c6 Nf3 Nf6 g3 g6
c4 c6 Nf3 d5
c4 c6 Nf3 d5 b3
c4 c6 Nf3 d5 b3 Bf5
c4 c6 Nf3 d5 b3 Bg4
c4 c6 Nf3 d5 b3 Nf6
c4 c6 Nf3 d5 b3 dxc4
c4 c6 Nf3 d5 cxd5
c4 c6 Nf3 d5 cxd5 cxd5
c4 c6 Nf3 d5 d4
c4 c6 Nf3 d5 d4 Nf6
c4 c6 Nf3 d5 d4 dxc4
c4 c6 Nf3 d5 d4 e6
c4 c6 Nf3 d5 e3
c4 c6 Nf3 d5 e3 Bg4
c4 c6 Nf3 d5 e3 Nf6
c4 c6 Nf3 d5 e3 e6
c4 c6 Nf3 d5 g3
c4 c6 Nf3 d5 g3 Bg4
c4 c6 Nf3 d5 g3 Nf6
c4 c6 Nf3 d5 g3 dxc4
c4 c6 Nf3 d5 g3 g6
c4 c6 d4
c4 c6 d4 Nf6
c4 c6 d4 Nf6 Bf4
c4 c6 d4 Nf6 Bf4 Qb6
c4 c6 d4 Nf6 Bf4 d5
c4 c6 d4 Nf6 Bf4 d6
c4 c6 d4 Nf6 Bf4 g6
c4 c6 d4 Nf6 Nc3
c4 c6 d4 Nf6 Nc3 d5
c4 c6 d4 Nf6 Nc3 d6
c4 c6 d4 Nf6 Nf3
c4 c6 d4 Nf6 Nf3 b5
c4 c6 d4 Nf6 Nf3 d5
c4 c6 d4 Nf6 Nf3 d6
c4 c6 d4 Nf6 Nf3 g6
c4 c6 d4 b5
c4 c6 d4 b5 b3
c4 c6 d4 b5 c5
c4 c6 d4 b5 cxb5
c4 c6 d4 b5 cxb5 Qa5+
c4 c6 d4 b5 cxb5 cxb5
c4 c6 d4 d5
c4 c6 d4 d5 Nc3
c4 c6 d4 d5 Nc3 Nf6
c4 c6 d4 d5 Nc3 dxc4
c4 c6 d4 d5 Nc3 e5
c4 c6 d4 d5 Nc3 e6
c4 c6 d4 d5 Nf3
c4 c6 d4 d5 Nf3 Nf6
c4 c6 d4 d5 Nf3 dxc4
c4 c6 d4 d5 Nf3 e6
c4 c6 d4 d5 cxd5
c4 c6 d4 d5 cxd5 cxd5
c4 c6 d4 d5 e3
c4 c6 d4 d5 e3 Bf5
c4 c6 d4 d5 e3 Nf6
c4 c6 d4 d5 e3 e6
c4 c6 d4 d6
c4 c6 d4 d6 Nc3
c4 c6 d4 d6 Nc3 Nd7
c4 c6 d4 d6 Nc3 Nf6
c4 c6 d4 d6 Nc3 Qc7
c4 c6 d4 d6 Nc3 e5
c4 c6 d4 d6 Nc3 g6
c4 c6 d4 d6 Nf3
c4 c6 d4 d6 Nf3 Bg4
c4 c6 d4 d6 Nf3 Nd7
c4 c6 d4 d6 Nf3 Nf6
c4 c6 d4 d6 Nf3 Qc7
c4 c6 d4 d6 Nf3 g6
c4 c6 d4 d6 e4
c4 c6 d4 g6
c4 c6 d4 g6 Nc3
c4 c6 d4 g6 Nc3 Bg7
c4 c6 d4 g6 Nc3 d5
c4 c6 d4 g6 Nf3
c4 c6 d4 g6 e4
c4 c6 e4
c4 c6 e4 d5
c4 c6 e4 d5 cxd5
c4 c6 e4 d5 cxd5 cxd5
c4 c6 e4 d5 exd5
c4 c6 e4 d5 exd5 Nf6
c4 c6 e4 d5 exd5 cxd5
c4 c6 e4 d6
c4 c6 e4 d6 Nc3
c4 c6 e4 d6 Nf3
c4 c6 e4 d6 d4
c4 c6 e4 d6 d4 Nd7
c4 c6 e4 d6 d4 Nf6
c4 c6 e4 d6 d4 Qc7
c4 c6 e4 d6 d4 e5
c4 c6 e4 d6 d4 g6
c4 c6 e4 e5
c4 c6 e4 e5 Nc3
c4 c6 e4 e5 Nc3 Bb4
c4 c6 e4 e5 Nc3 Bc5
c4 c6 e4 e5 Nc3 Be7
c4 c6 e4 e5 Nc3 Nf6
c4 c6 e4 e5 Nc3 d6
c4 c6 e4 e5 Nf3
c4 c6 e4 e5 Nf3 Nf6
c4 c6 e4 e5 Nf3 Qa5
c4 c6 e4 e5 Nf3 Qc7
c4 c6 e4 e5 Nf3 d6
c4 c6 e4 e5 Nf3 f5
c4 c6 e4 e5 d4
c4 c6 e4 e5 d4 Bb4+
c4 c6 e4 e5 d4 Nf6
c4 c6 e4 e5 d4 d6
c4 c6 e4 g6
c4 c6 e4 g6 Nc3
c4 c6 e4 g6 Nc3 Bg7
c4 c6 e4 g6 d4
c4 c6 e4 g6 d4 Bg7
c4 c6 e4 g6 d4 d5
c4 c6 e4 g6 d4 d6
c4 c6 g3
c4 c6 g3 Nf6
c4 c6 g3 Nf6 Bg2
c4 c6 g3 Nf6 Bg2 d5
c4 c6 g3 Nf6 Bg2 e5
c4 c6 g3 Nf6 Nf3
c4 c6 g3 Nf6 Nf3 d5
c4 c6 g3 Nf6 Nf3 d6
c4 c6 g3 Nf6 Nf3 g6
c4 c6 g3 Nf6 b3
c4 c6 g3 Nf6 b3 d5
c4 c6 g3 Nf6 b3 e5
c4 c6 g3 Nf6 b3 g6
c4 c6 g3 d5
c4 c6 g3 d5 Bg2
c4 c6 g3 d5 Bg2 Nf6
c4 c6 g3 d5 Bg2 dxc4
c4 c6 g3 d5 Bg2 e5
c4 c6 g3 d5 Bg2 e6
c4 c6 g3 d5 Bg2 g6
c4 c6 g3 d5 Nf3
c4 c6 g3 d5 Nf3 Bg4
c4 c6 g3 d5 Nf3 Nf6
c4 c6 g3 d5 Nf3 dxc4
c4 c6 g3 d5 Nf3 g6
c4 c6 g3 d5 Qc2
c4 c6 g3 d5 cxd5
c4 c6 g3 g6
c4 e5
c4 e5 Nc3
c4 e5 Nc3 Bb4
c4 e5 Nc3 Bb4 Nd5
c4 e5 Nc3 Bb4 Nd5 Ba5
c4 e5 Nc3 Bb4 Nd5 Bc5
c4 e5 Nc3 Bb4 Nd5 Bd6
c4 e5 Nc3 Bb4 Nd5 Be7
c4 e5 Nc3 Bb4 Nd5 a5
c4 e5 Nc3 Bb4 Nf3
c4 e5 Nc3 Bb4 Nf3 Bxc3
c4 e5 Nc3 Bb4 Nf3 Nc6
c4 e5 Nc3 Bb4 Nf3 d6
c4 e5 Nc3 Bb4 Qb3
c4 e5 Nc3 Bb4 Qb3 Bc5
c4 e5 Nc3 Bb4 Qb3 Be7
c4 e5 Nc3 Bb4 Qb3 Bxc3
c4 e5 Nc3 Bb4 Qb3 Nc6
c4 e5 Nc3 Bb4 Qb3 a5
c4 e5 Nc3 Bb4 Qc2
c4 e5 Nc3 Bb4 Qc2 Bxc3
c4 e5 Nc3 Bb4 Qc2 Nc6
c4 e5 Nc3 Bb4 Qc2 Ne7
c4 e5 Nc3 Bb4 Qc2 Nf6
c4 e5 Nc3 Bb4 Qc2 c6
c4 e5 Nc3 Bb4 g3
c4 e5 Nc3 Bb4 g3 Bxc3
c4 e5 Nc3 Bb4 g3 Nc6
c4 e5 Nc3 Bb4 g3 Ne7
c4 e5 Nc3 Bb4 g3 Nf6
c4 e5 Nc3 Nc6
c4 e5 Nc3 Nc6 Nf3
c4 e5 Nc3 Nc6 Nf3 Bb4
c4 e5 Nc3 Nc6 Nf3 Nf6
c4 e5 Nc3 Nc6 Nf3 d6
c4 e5 Nc3 Nc6 Nf3 f5
c4 e5 Nc3 Nc6 Nf3 g6
c4 e5 Nc3 Nc6 e3
c4 e5 Nc3 Nc6 e3 Bc5
c4 e5 Nc3 Nc6 e3 Nf6
c4 e5 Nc3 Nc6 e3 d6
c4 e5 Nc3 Nc6 e3 f5
c4 e5 Nc3 Nc6 e3 g6
c4 e5 Nc3 Nc6 g3
c4 e5 Nc3 Nc6 g3 Bc5
c4 e5 Nc3 Nc6 g3 Nf6
c4 e5 Nc3 Nc6 g3 d6
c4 e5 Nc3 Nc6 g3 f5
c4 e5 Nc3 Nc6 g3 g6
c4 e5 Nc3 Nf6
c4 e5 Nc3 Nf6 Nf3
c4 e5 Nc3 Nf6 Nf3 Nc6
c4 e5 Nc3 Nf6 Nf3 d6
c4 e5 Nc3 Nf6 Nf3 e4
c4 e5 Nc3 Nf6 e3
c4 e5 Nc3 Nf6 e3 Bb4
c4 e5 Nc3 Nf6 e3 Nc6
c4 e5 Nc3 Nf6 e3 c6
c4 e5 Nc3 Nf6 e3 d5
c4 e5 Nc3 Nf6 e3 d6
c4 e5 Nc3 Nf6 g3
c4 e5 Nc3 Nf6 g3 Bb4
c4 e5 Nc3 Nf6 g3 Bc5
c4 e5 Nc3 Nf6 g3 Nc6
c4 e5 Nc3 Nf6 g3 c6
c4 e5 Nc3 Nf6 g3 d5
c4 e5 Nc3 d6
c4 e5 Nc3 d6 Nf3
c4 e5 Nc3 d6 Nf3 Bg4
c4 e5 Nc3 d6 Nf3 Nc6
c4 e5 Nc3 d6 Nf3 Nf6
c4 e5 Nc3 d6 Nf3 f5
c4 e5 Nc3 d6 Nf3 g6
c4 e5 Nc3 d6 d4
c4 e5 Nc3 d6 d4 Nc6
c4 e5 Nc3 d6 d4 Nd7
c4 e5 Nc3 d6 d4 Nf6
c4 e5 Nc3 d6 d4 exd4
c4 e5 Nc3 d6 d4 g6
c4 e5 Nc3 d6 e3
c4 e5 Nc3 d6 e3 Be7
c4 e5 Nc3 d6 e3 Nf6
c4 e5 Nc3 d6 e3 c6
c4 e5 Nc3 d6 e3 f5
c4 e5 Nc3 d6 e3 g6
c4 e5 Nc3 d6 g3
c4 e5 Nc3 d6 g3 Be6
c4 e5 Nc3 d6 g3 Nc6
c4 e5 Nc3 d6 g3 Nf6
c4 e5 Nc3 d6 g3 f5
c4 e5 Nc3 d6 g3 g6
c4 e5 Nf3
c4 e5 Nf3 Nc6
c4 e5 Nf3 Nc6 Nc3
c4 e5 Nf3 Nc6 Nc3 Bb4
c4 e5 Nf3 Nc6 Nc3 Nf6
c4 e5 Nf3 Nc6 Nc3 d6
c4 e5 Nf3 Nc6 Nc3 f5
c4 e5 Nf3 Nc6 Nc3 g6
c4 e5 Nf3 Nc6 d3
c4 e5 Nf3 Nc6 d4
c4 e5 Nf3 Nc6 d4 Bb4+
c4 e5 Nf3 Nc6 d4 d6
c4 e5 Nf3 Nc6 d4 e4
c4 e5 Nf3 Nc6 d4 exd4
c4 e5 Nf3 Nc6 g3
c4 e5 Nf3 Nc6 g3 Bc5
c4 e5 Nf3 Nc6 g3 Nf6
c4 e5 Nf3 Nc6 g3 e4
c4 e5 Nf3 Nc6 g3 f5
c4 e5 Nf3 Nc6 g3 g6
c4 e5 Nf3 d6
c4 e5 Nf3 d6 Nc3
c4 e5 Nf3 d6 Nc3 Bg4
c4 e5 Nf3 d6 Nc3 Nc6
c4 e5 Nf3 d6 Nc3 Nf6
c4 e5 Nf3 d6 Nc3 f5
c4 e5 Nf3 d6 Nc3 g6
c4 e5 Nf3 d6 d3
c4 e5 Nf3 d6 d4
c4 e5 Nf3 d6 d4 Nc6
c4 e5 Nf3 d6 d4 Nd7
c4 e5 Nf3 d6 d4 e4
c4 e5 Nf3 d6 d4 exd4
c4 e5 Nf3 d6 g3
c4 e5 Nf3 e4
c4 e5 Nf3 e4 Nd4
c4 e5 Nf3 e4 Nd4 Nc6
c4 e5 Nf3 e4 Nd4 Nf6
c4 e5 Nf3 e4 Nd4 c6
c4 e5 Nf3 e4 Nd4 d5
c4 e5 Nf3 e4 Ng1
c4 e5 d3
c4 e5 d3 Bb4+
c4 e5 d3 Bb4+ Bd2
c4 e5 d3 Bb4+ Nc3
c4 e5 d3 Bb4+ Nd2
c4 e5 d3 Bb4+ Nd2 Nf6
c4 e5 d3 Bb4+ Nd2 a5
c4 e5 d3 Bb4+ Nd2 c5
c4 e5 d3 Bb4+ Nd2 c6
c4 e5 d3 Bb4+ Nd2 f5
c4 e5 d3 Nc6
c4 e5 d3 Nc6 Nc3
c4 e5 d3 Nc6 Nc3 Bb4
c4 e5 d3 Nc6 Nc3 Nf6
c4 e5 d3 Nc6 Nc3 d6
c4 e5 d3 Nc6 Nc3 f5
c4 e5 d3 Nc6 Nc3 g6
c4 e5 d3 Nc6 Nf3
c4 e5 d3 Nc6 Nf3 Bb4+
c4 e5 d3 Nc6 Nf3 Bc5
c4 e5 d3 Nc6 Nf3 Nf6
c4 e5 d3 Nc6 Nf3 f5
c4 e5 d3 Nc6 Nf3 g6
c4 e5 d3 Nc6 a3
c4 e5 d3 Nc6 g3
c4 e5 d3 Nf6
c4 e5 d3 Nf6 Nc3
c4 e5 d3 Nf6 Nf3
c4 e5 d3 Nf6 Nf3 Bb4+
c4 e5 d3 Nf6 Nf3 Nc6
c4 e5 d3 Nf6 Nf3 d6
c4 e5 d3 Nf6 a3
c4 e5 d3 Nf6 a3 Nc6
c4 e5 d3 Nf6 a3 a5
c4 e5 d3 Nf6 a3 c6
c4 e5 d3 Nf6 a3 d5
c4 e5 d3 Nf6 a3 g6
c4 e5 d3 Nf6 g3
c4 e5 d3 f5
c4 e5 d3 f5 Nc3
c4 e5 d3 f5 Nf3
c4 e5 d3 f5 g3
c4 e5 d3 g6
c4 e5 d3 g6 Nc3
c4 e5 d3 g6 Nc3 Bg7
c4 e5 d3 g6 Nf3
c4 e5 d3 g6 g3
c4 e5 e3
c4 e5 e3 Nc6
c4 e5 e3 Nc6 Nc3
c4 e5 e3 Nc6 Nc3 Bc5
c4 e5 e3 Nc6 Nc3 Nf6
c4 e5 e3 Nc6 Nc3 d6
c4 e5 e3 Nc6 Nc3 f5
c4 e5 e3 Nc6 Nc3 g6
c4 e5 e3 Nc6 a3
c4 e5 e3 Nc6 d4
c4 e5 e3 Nf6
c4 e5 e3 Nf6 Nc3
c4 e5 e3 Nf6 Nc3 Bb4
c4 e5 e3 Nf6 Nc3 Nc6
c4 e5 e3 Nf6 Nc3 c6
c4 e5 e3 Nf6 Nc3 d5
c4 e5 e3 Nf6 Nc3 d6
c4 e5 e3 Nf6 Nf3
c4 e5 e3 Nf6 a3
c4 e5 e3 Nf6 a3 Be7
c4 e5 e3 Nf6 a3 c6
c4 e5 e3 Nf6 a3 d5
c4 e5 e3 Nf6 a3 d6
c4 e5 e3 Nf6 a3 g6
c4 e5 e3 Nf6 b3
c4 e5 e3 Nf6 d4
c4 e5 e3 Nf6 d4 Bb4+
c4 e5 e3 Nf6 d4 Nc6
c4 e5 e3 Nf6 d4 e4
c4 e5 e3 Nf6 d4 exd4
c4 e5 e3 c6
c4 e5 e3 d6
c4 e5 e3 d6 Nc3
c4 e5 e3 d6 Nc3 Be7
c4 e5 e3 d6 Nc3 Nf6
c4 e5 e3 d6 Nc3 c6
c4 e5 e3 d6 Nc3 f5
c4 e5 e3 d6 Nc3 g6
c4 e5 e3 d6 d4
c4 e5 e3 g6
c4 e5 g3
c4 e5 g3 Nc6
c4 e5 g3 Nc6 Bg2
c4 e5 g3 Nc6 Bg2 Bc5
c4 e5 g3 Nc6 Bg2 Nf6
c4 e5 g3 Nc6 Bg2 d6
c4 e5 g3 Nc6 Bg2 f5
c4 e5 g3 Nc6 Bg2 g6
c4 e5 g3 Nc6 Nc3
c4 e5 g3 Nc6 Nc3 Bc5
c4 e5 g3 Nc6 Nc3 Nf6
c4 e5 g3 Nc6 Nc3 d6
c4 e5 g3 Nc6 Nc3 f5
c4 e5 g3 Nc6 Nc3 g6
c4 e5 g3 Nf6
c4 e5 g3 Nf6 Bg2
c4 e5 g3 Nf6 Bg2 Bc5
c4 e5 g3 Nf6 Bg2 Nc6
c4 e5 g3 Nf6 Bg2 c6
c4 e5 g3 Nf6 Bg2 d5
c4 e5 g3 Nf6 Bg2 h6
c4 e5 g3 Nf6 Nc3
c4 e5 g3 Nf6 Nc3 Bb4
c4 e5 g3 Nf6 Nc3 Bc5
c4 e5 g3 Nf6 Nc3 Nc6
c4 e5 g3 Nf6 Nc3 c6
c4 e5 g3 Nf6 Nc3 d5
c4 e5 g3 c6
c4 e5 g3 c6 Bg2
c4 e5 g3 c6 Bg2 Nf6
c4 e5 g3 c6 Bg2 d5
c4 e5 g3 c6 Nc3
c4 e5 g3 c6 Nf3
c4 e5 g3 c6 Nf3 d6
c4 e5 g3 c6 Nf3 e4
c4 e5 g3 c6 d4
c4 e5 g3 c6 d4 Bb4+
c4 e5 g3 c6 d4 d6
c4 e5 g3 c6 d4 e4
c4 e5 g3 c6 d4 exd4
c4 e5 g3 d6
c4 e5 g3 d6 Bg2
c4 e5 g3 d6 Bg2 Be7
c4 e5 g3 d6 Bg2 Nc6
c4 e5 g3 d6 Bg2 Nf6
c4 e5 g3 d6 Bg2 f5
c4 e5 g3 d6 Bg2 g6
c4 e5 g3 d6 Nc3
c4 e5 g3 d6 Nc3 Be6
c4 e5 g3 d6 Nc3 Nc6
c4 e5 g3 d6 Nc3 Nf6
c4 e5 g3 d6 Nc3 f5
c4 e5 g3 d6 Nc3 g6
c4 e5 g3 d6 d4
c4 e5 g3 g6
c4 e5 g3 g6 Bg2
c4 e5 g3 g6 Bg2 Bg7
c4 e5 g3 g6 Nc3
c4 e5 g3 g6 Nc3 Bg7
c4 e5 g3 g6 d4
c4 e5 g3 g6 d4 Bg7
c4 e5 g3 g6 d4 Nc6
c4 e5 g3 g6 d4 d6
c4 e5 g3 g6 d4 exd4
c4 e6
c4 e6 Nc3
c4 e6 Nc3 Bb4
c4 e6 Nc3 Bb4 Nf3
c4 e6 Nc3 Bb4 Nf3 Bxc3
c4 e6 Nc3 Bb4 Nf3 Ne7
c4 e6 Nc3 Bb4 Nf3 Nf6
c4 e6 Nc3 Bb4 Nf3 b6
c4 e6 Nc3 Bb4 Nf3 c5
c4 e6 Nc3 Bb4 Qb3
c4 e6 Nc3 Bb4 Qb3 Ba5
c4 e6 Nc3 Bb4 Qb3 Bxc3
c4 e6 Nc3 Bb4 Qb3 Nc6
c4 e6 Nc3 Bb4 Qb3 a5
c4 e6 Nc3 Bb4 Qb3 c5
c4 e6 Nc3 Bb4 Qc2
c4 e6 Nc3 Bb4 Qc2 Nf6
c4 e6 Nc3 Bb4 Qc2 b6
c4 e6 Nc3 Bb4 Qc2 c5
c4 e6 Nc3 Bb4 Qc2 d5
c4 e6 Nc3 Bb4 Qc2 f5
c4 e6 Nc3 Bb4 e4
c4 e6 Nc3 Bb4 e4 Nc6
c4 e6 Nc3 Bb4 e4 Ne7
c4 e6 Nc3 Bb4 e4 b6
c4 e6 Nc3 Bb4 e4 c5
c4 e6 Nc3 Bb4 e4 d6
c4 e6 Nc3 Bb4 g3
c4 e6 Nc3 Bb4 g3 Ne7
c4 e6 Nc3 Bb4 g3 Nf6
c4 e6 Nc3 Bb4 g3 f5
c4 e6 Nc3 Nf6
c4 e6 Nc3 Nf6 Nf3
c4 e6 Nc3 Nf6 Nf3 Bb4
c4 e6 Nc3 Nf6 Nf3 b6
c4 e6 Nc3 Nf6 Nf3 c5
c4 e6 Nc3 Nf6 Nf3 d5
c4 e6 Nc3 Nf6 d4
c4 e6 Nc3 Nf6 d4 Bb4
c4 e6 Nc3 Nf6 d4 c5
c4 e6 Nc3 Nf6 d4 d5
c4 e6 Nc3 Nf6 e4
c4 e6 Nc3 Nf6 e4 Nc6
c4 e6 Nc3 Nf6 e4 c5
c4 e6 Nc3 Nf6 e4 d5
c4 e6 Nc3 Nf6 e4 d6
c4 e6 Nc3 Nf6 e4 e5
c4 e6 Nc3 Nf6 g3
c4 e6 Nc3 Nf6 g3 Bb4
c4 e6 Nc3 Nf6 g3 Be7
c4 e6 Nc3 Nf6 g3 c5
c4 e6 Nc3 Nf6 g3 d5
c4 e6 Nc3 b6
c4 e6 Nc3 b6 Nf3
c4 e6 Nc3 b6 Nf3 Bb7
c4 e6 Nc3 b6 a3
c4 e6 Nc3 b6 d4
c4 e6 Nc3 b6 d4 Bb4
c4 e6 Nc3 b6 d4 Bb7
c4 e6 Nc3 b6 e4
c4 e6 Nc3 b6 e4 Bb4
c4 e6 Nc3 b6 e4 Bb7
c4 e6 Nc3 b6 e4 c5
c4 e6 Nc3 b6 g3
c4 e6 Nc3 c5
c4 e6 Nc3 c5 Nf3
c4 e6 Nc3 c5 Nf3 Nc6
c4 e6 Nc3 c5 Nf3 Nf6
c4 e6 Nc3 c5 Nf3 a6
c4 e6 Nc3 c5 Nf3 b6
c4 e6 Nc3 c5 Nf3 d5
c4 e6 Nc3 c5 e3
c4 e6 Nc3 c5 e4
c4 e6 Nc3 c5 e4 Nc6
c4 e6 Nc3 c5 e4 Nf6
c4 e6 Nc3 c5 e4 a6
c4 e6 Nc3 c5 e4 b6
c4 e6 Nc3 c5 e4 d6
c4 e6 Nc3 c5 g3
c4 e6 Nc3 d5
c4 e6 Nc3 d5 cxd5
c4 e6 Nc3 d5 cxd5 exd5
c4 e6 Nc3 d5 d4
c4 e6 Nc3 d5 d4 Bb4
c4 e6 Nc3 d5 d4 Be7
c4 e6 Nc3 d5 d4 Nf6
c4 e6 Nc3 d5 d4 c5
c4 e6 Nc3 d5 d4 c6
c4 e6 Nc3 d5 e3
c4 e6 Nc3 d5 e3 Nf6
c4 e6 Nc3 d5 e3 a6
c4 e6 Nc3 d5 e3 c5
c4 e6 Nc3 d5 e3 c6
c4 e6 Nc3 d5 e3 dxc4
c4 e6 Nf3
c4 e6 Nf3 Nf6
c4 e6 Nf3 Nf6 Nc3
c4 e6 Nf3 Nf6 Nc3 Bb4
c4 e6 Nf3 Nf6 Nc3 b6
c4 e6 Nf3 Nf6 Nc3 c5
c4 e6 Nf3 Nf6 Nc3 d5
c4 e6 Nf3 Nf6 b3
c4 e6 Nf3 Nf6 b3 Be7
c4 e6 Nf3 Nf6 b3 b6
c4 e6 Nf3 Nf6 b3 c5
c4 e6 Nf3 Nf6 b3 d5
c4 e6 Nf3 Nf6 d4
c4 e6 Nf3 Nf6 d4 Bb4+
c4 e6 Nf3 Nf6 d4 b6
c4 e6 Nf3 Nf6 d4 c5
c4 e6 Nf3 Nf6 d4 d5
c4 e6 Nf3 Nf6 e3
c4 e6 Nf3 Nf6 e3 Be7
c4 e6 Nf3 Nf6 e3 b6
c4 e6 Nf3 Nf6 e3 c5
c4 e6 Nf3 Nf6 e3 d5
c4 e6 Nf3 Nf6 g3
c4 e6 Nf3 Nf6 g3 Be7
c4 e6 Nf3 Nf6 g3 a6
c4 e6 Nf3 Nf6 g3 b6
c4 e6 Nf3 Nf6 g3 c5
c4 e6 Nf3 Nf6 g3 d5
c4 e6 Nf3 b6
c4 e6 Nf3 b6 Nc3
c4 e6 Nf3 b6 Nc3 Bb7
c4 e6 Nf3 b6 b3
c4 e6 Nf3 b6 d4
c4 e6 Nf3 b6 e4
c4 e6 Nf3 b6 e4 Bb7
c4 e6 Nf3 b6 g3
c4 e6 Nf3 b6 g3 Ba6
c4 e6 Nf3 b6 g3 Bb7
c4 e6 Nf3 b6 g3 Nf6
c4 e6 Nf3 b6 g3 c5
c4 e6 Nf3 c5
c4 e6 Nf3 c5 Nc3
c4 e6 Nf3 c5 Nc3 Nc6
c4 e6 Nf3 c5 Nc3 Nf6
c4 e6 Nf3 c5 Nc3 a6
c4 e6 Nf3 c5 Nc3 b6
c4 e6 Nf3 c5 Nc3 d5
c4 e6 Nf3 c5 d4
c4 e6 Nf3 c5 d4 Nf6
c4 e6 Nf3 c5 d4 a6
c4 e6 Nf3 c5 d4 cxd4
c4 e6 Nf3 c5 d4 d5
c4 e6 Nf3 c5 e3
c4 e6 Nf3 c5 e3 Nc6
c4 e6 Nf3 c5 e3 Nf6
c4 e6 Nf3 c5 e3 d5
c4 e6 Nf3 c5 g3
c4 e6 Nf3 c5 g3 Nc6
c4 e6 Nf3 c5 g3 Nf6
c4 e6 Nf3 c5 g3 a6
c4 e6 Nf3 c5 g3 b6
c4 e6 Nf3 c5 g3 d5
c4 e6 Nf3 d5
c4 e6 Nf3 d5 b3
c4 e6 Nf3 d5 b3 Be7
c4 e6 Nf3 d5 b3 Nf6
c4 e6 Nf3 d5 b3 a5
c4 e6 Nf3 d5 b3 c5
c4 e6 Nf3 d5 b3 d4
c4 e6 Nf3 d5 d4
c4 e6 Nf3 d5 d4 Nf6
c4 e6 Nf3 d5 d4 a6
c4 e6 Nf3 d5 d4 c5
c4 e6 Nf3 d5 d4 c6
c4 e6 Nf3 d5 d4 dxc4
c4 e6 Nf3 d5 e3
c4 e6 Nf3 d5 e3 Nf6
c4 e6 Nf3 d5 e3 c5
c4 e6 Nf3 d5 e3 c6
c4 e6 Nf3 d5 e3 dxc4
c4 e6 Nf3 d5 g3
c4 e6 Nf3 d5 g3 Nf6
c4 e6 Nf3 d5 g3 c5
c4 e6 Nf3 d5 g3 c6
c4 e6 Nf3 d5 g3 d4
c4 e6 Nf3 d5 g3 dxc4
c4 e6 Nf3 f5
c4 e6 Nf3 f5 Nc3
c4 e6 Nf3 f5 Nc3 Nf6
c4 e6 Nf3 f5 b3
c4 e6 Nf3 f5 b3 Nf6
c4 e6 Nf3 f5 d4
c4 e6 Nf3 f5 d4 Nf6
c4 e6 Nf3 f5 d4 d5
c4 e6 Nf3 f5 g3
c4 e6 Nf3 f5 g3 Nf6
c4 e6 Nf3 f5 g3 b6
c4 e6 d4
c4 e6 d4 Bb4+
c4 e6 d4 Bb4+ Bd2
c4 e6 d4 Bb4+ Bd2 Bxd2+
c4 e6 d4 Bb4+ Bd2 Qe7
c4 e6 d4 Bb4+ Bd2 a5
c4 e6 d4 Bb4+ Bd2 c5
c4 e6 d4 Bb4+ Nc3
c4 e6 d4 Bb4+ Nc3 Bxc3+
c4 e6 d4 Bb4+ Nc3 Nf6
c4 e6 d4 Bb4+ Nc3 b6
c4 e6 d4 Bb4+ Nc3 c5
c4 e6 d4 Bb4+ Nc3 f5
c4 e6 d4 Bb4+ Nd2
c4 e6 d4 Bb4+ Nd2 Nf6
c4 e6 d4 Bb4+ Nd2 b6
c4 e6 d4 Bb4+ Nd2 c5
c4 e6 d4 Bb4+ Nd2 d5
c4 e6 d4 Bb4+ Nd2 f5
c4 e6 d4 Nf6
c4 e6 d4 Nf6 Nc3
c4 e6 d4 Nf6 Nc3 Bb4
c4 e6 d4 Nf6 Nc3 c5
c4 e6 d4 Nf6 Nc3 d5
c4 e6 d4 Nf6 Nf3
c4 e6 d4 Nf6 Nf3 Bb4+
c4 e6 d4 Nf6 Nf3 b6
c4 e6 d4 Nf6 Nf3 c5
c4 e6 d4 Nf6 Nf3 d5
c4 e6 d4 Nf6 g3
c4 e6 d4 Nf6 g3 Bb4+
c4 e6 d4 Nf6 g3 c5
c4 e6 d4 Nf6 g3 d5
c4 e6 d4 b6
c4 e6 d4 b6 Nc3
c4 e6 d4 b6 Nc3 Bb4
c4 e6 d4 b6 Nc3 Bb7
c4 e6 d4 b6 Nf3
c4 e6 d4 b6 Nf3 Bb7
c4 e6 d4 b6 Nf3 Nf6
c4 e6 d4 b6 a3
c4 e6 d4 b6 a3 Bb7
c4 e6 d4 b6 a3 Nf6
c4 e6 d4 b6 a3 c5
c4 e6 d4 b6 a3 f5
c4 e6 d4 b6 a3 g6
c4 e6 d4 b6 e4
c4 e6 d4 b6 e4 Bb4+
c4 e6 d4 b6 e4 Bb7
c4 e6 d4 d5
c4 e6 d4 d5 Nc3
c4 e6 d4 d5 Nc3 Bb4
c4 e6 d4 d5 Nc3 Be7
c4 e6 d4 d5 Nc3 Nf6
c4 e6 d4 d5 Nc3 c5
c4 e6 d4 d5 Nc3 c6
c4 e6 d4 d5 Nf3
c4 e6 d4 d5 Nf3 Nf6
c4 e6 d4 d5 Nf3 a6
c4 e6 d4 d5 Nf3 c5
c4 e6 d4 d5 Nf3 c6
c4 e6 d4 d5 Nf3 dxc4
c4 e6 d4 d5 g3
c4 e6 d4 d5 g3 Bb4+
c4 e6 d4 d5 g3 Nf6
c4 e6 d4 d5 g3 c5
c4 e6 d4 d5 g3 c6
c4 e6 d4 d5 g3 dxc4
c4 e6 d4 f5
c4 e6 d4 f5 Nc3
c4 e6 d4 f5 Nc3 Bb4
c4 e6 d4 f5 Nc3 Nf6
c4 e6 d4 f5 Nc3 d5
c4 e6 d4 f5 Nf3
c4 e6 d4 f5 Nf3 Nf6
c4 e6 d4 f5 Nf3 d5
c4 e6 d4 f5 g3
c4 e6 d4 f5 g3 Nf6
c4 e6 d4 f5 g3 d5
c4 e6 e4
c4 e6 e4 b6
c4 e6 e4 b6 Nc3
c4 e6 e4 b6 Nc3 Bb4
c4 e6 e4 b6 Nc3 Bb7
c4 e6 e4 b6 Nc3 c5
c4 e6 e4 b6 d4
c4 e6 e4 b6 g3
c4 e6 e4 c5
c4 e6 e4 c5 Nc3
c4 e6 e4 c5 Nc3 Nc6
c4 e6 e4 c5 Nc3 Nf6
c4 e6 e4 c5 Nc3 a6
c4 e6 e4 c5 Nc3 b6
c4 e6 e4 c5 Nc3 d6
c4 e6 e4 c5 Nf3
c4 e6 e4 c5 Nf3 Nc6
c4 e6 e4 c5 Nf3 a6
c4 e6 e4 c5 Nf3 b6
c4 e6 e4 c5 Nf3 d6
c4 e6 e4 d5
c4 e6 e4 d5 cxd5
c4 e6 e4 d5 cxd5 exd5
c4 e6 e4 d5 e5
c4 e6 e4 d5 exd5
c4 e6 e4 d5 exd5 exd5
c4 e6 g3
c4 e6 g3 Nf6
c4 e6 g3 Nf6 Bg2
c4 e6 g3 Nf6 Bg2 Be7
c4 e6 g3 Nf6 Bg2 c5
c4 e6 g3 Nf6 Bg2 d5
c4 e6 g3 Nf6 Nf3
c4 e6 g3 Nf6 Nf3 Be7
c4 e6 g3 Nf6 Nf3 a6
c4 e6 g3 Nf6 Nf3 b6
c4 e6 g3 Nf6 Nf3 c5
c4 e6 g3 Nf6 Nf3 d5
c4 e6 g3 c5
c4 e6 g3 c5 Bg2
c4 e6 g3 c5 Bg2 Nc6
c4 e6 g3 c5 Bg2 Nf6
c4 e6 g3 c5 Bg2 a6
c4 e6 g3 c5 Bg2 d5
c4 e6 g3 c5 Nf3
c4 e6 g3 c5 Nf3 Nc6
c4 e6 g3 c5 Nf3 Nf6
c4 e6 g3 c5 Nf3 a6
c4 e6 g3 c5 Nf3 b6
c4 e6 g3 c5 Nf3 d5
c4 e6 g3 d5
c4 e6 g3 d5 Bg2
c4 e6 g3 d5 Bg2 Nf6
c4 e6 g3 d5 Bg2 c5
c4 e6 g3 d5 Bg2 c6
c4 e6 g3 d5 Bg2 d4
c4 e6 g3 d5 Bg2 dxc4
c4 e6 g3 d5 Nf3
c4 e6 g3 d5 Nf3 Nf6
c4 e6 g3 d5 Nf3 c5
c4 e6 g3 d5 Nf3 c6
c4 e6 g3 d5 Nf3 d4
c4 e6 g3 d5 Nf3 dxc4
c4 e6 g3 d5 d4
c4 e6 g3 d5 d4 Bb4+
c4 e6 g3 d5 d4 Nf6
c4 e6 g3 d5 d4 c5
c4 e6 g3 d5 d4 c6
c4 e6 g3 d5 d4 dxc4
c4 e6 g3 f5
c4 e6 g3 f5 Bg2
c4 e6 g3 f5 Bg2 Nf6
c4 e6 g3 f5 d4
d4
d4 Nf6
d4 Nf6 Bf4
d4 Nf6 Bf4 c5
d4 Nf6 Bf4 c5 c3
d4 Nf6 Bf4 c5 c3 Qb6
d4 Nf6 Bf4 c5 c3 b6
d4 Nf6 Bf4 c5 c3 cxd4
d4 Nf6 Bf4 c5 c3 d5
d4 Nf6 Bf4 c5 c3 e6
d4 Nf6 Bf4 c5 d5
d4 Nf6 Bf4 c5 d5 Qb6
d4 Nf6 Bf4 c5 d5 Qb6 Bc1
d4 Nf6 Bf4 c5 d5 Qb6 Nc3
d4 Nf6 Bf4 c5 d5 b5
d4 Nf6 Bf4 c5 d5 b5 Nf3
d4 Nf6 Bf4 c5 d5 b5 a4
d4 Nf6 Bf4 c5 d5 b5 c4
d4 Nf6 Bf4 c5 d5 b5 e4
d4 Nf6 Bf4 c5 d5 b5 f3
d4 Nf6 Bf4 c5 d5 d6
d4 Nf6 Bf4 c5 d5 d6 Nc3
d4 Nf6 Bf4 c5 d5 d6 Nf3
d4 Nf6 Bf4 c5 d5 d6 c4
d4 Nf6 Bf4 c5 d5 e6
d4 Nf6 Bf4 c5 d5 g6
d4 Nf6 Bf4 c5 dxc5
d4 Nf6 Bf4 c5 dxc5 Na6
d4 Nf6 Bf4 c5 dxc5 Na6 Nc3
d4 Nf6 Bf4 c5 dxc5 Na6 Qd4
d4 Nf6 Bf4 c5 dxc5 Na6 c4
d4 Nf6 Bf4 c5 dxc5 Na6 e3
d4 Nf6 Bf4 c5 dxc5 Na6 f3
d4 Nf6 Bf4 c5 dxc5 Nc6
d4 Nf6 Bf4 c5 dxc5 Qa5+
d4 Nf6 Bf4 c5 dxc5 e6
d4 Nf6 Bf4 c5 e3
d4 Nf6 Bf4 c5 e3 Nd5
d4 Nf6 Bf4 c5 e3 Nd5 Bg3
d4 Nf6 Bf4 c5 e3 Nd5 Bxb8
d4 Nf6 Bf4 c5 e3 Qb6
d4 Nf6 Bf4 c5 e3 Qb6 Na3
d4 Nf6 Bf4 c5 e3 Qb6 Nc3
d4 Nf6 Bf4 c5 e3 Qb6 Nf3
d4 Nf6 Bf4 c5 e3 Qb6 b3
d4 Nf6 Bf4 c5 e3 cxd4
d4 Nf6 Bf4 c5 e3 cxd4 exd4
d4 Nf6 Bf4 c5 e3 d5
d4 Nf6 Bf4 c5 e3 d5 Nc3
d4 Nf6 Bf4 c5 e3 d5 Nd2
d4 Nf6 Bf4 c5 e3 d5 Nf3
d4 Nf6 Bf4 c5 e3 d5 c3
d4 Nf6 Bf4 c5 e3 d5 dxc5
d4 Nf6 Bf4 c5 e3 g6
d4 Nf6 Bf4 c5 e3 g6 Nc3
d4 Nf6 Bf4 c5 e3 g6 Nd2
d4 Nf6 Bf4 c5 e3 g6 Nf3
d4 Nf6 Bf4 c5 e3 g6 c3
d4 Nf6 Bf4 c5 e3 g6 dxc5
d4 Nf6 Bf4 d5
d4 Nf6 Bf4 d5 Nc3
d4 Nf6 Bf4 d5 Nc3 Bf5
d4 Nf6 Bf4 d5 Nc3 Bf5 Nb5
d4 Nf6 Bf4 d5 Nc3 Bf5 Nf3
d4 Nf6 Bf4 d5 Nc3 Bf5 e3
d4 Nf6 Bf4 d5 Nc3 Bf5 f3
d4 Nf6 Bf4 d5 Nc3 a6
d4 Nf6 Bf4 d5 Nc3 a6 Nf3
d4 Nf6 Bf4 d5 Nc3 a6 e3
d4 Nf6 Bf4 d5 Nc3 c5
d4 Nf6 Bf4 d5 Nc3 c5 e3
d4 Nf6 Bf4 d5 Nc3 c5 e4
d4 Nf6 Bf4 d5 Nc3 e6
d4 Nf6 Bf4 d5 Nc3 e6 Nb5
d4 Nf6 Bf4 d5 Nc3 e6 e3
d4 Nf6 Bf4 d5 Nc3 g6
d4 Nf6 Bf4 d5 Nc3 g6 Nb5
d4 Nf6 Bf4 d5 Nc3 g6 Nf3
d4 Nf6 Bf4 d5 Nc3 g6 Qd2
d4 Nf6 Bf4 d5 Nc3 g6 e3
d4 Nf6 Bf4 d5 Nc3 g6 h4
d4 Nf6 Bf4 d5 Nf3
d4 Nf6 Bf4 d5 Nf3 Bf5
d4 Nf6 Bf4 d5 Nf3 Bf5 Nbd2
d4 Nf6 Bf4 d5 Nf3 Bf5 Nh4
d4 Nf6 Bf4 d5 Nf3 Bf5 c3
d4 Nf6 Bf4 d5 Nf3 Bf5 c4
d4 Nf6 Bf4 d5 Nf3 Bf5 e3
d4 Nf6 Bf4 d5 Nf3 c5
d4 Nf6 Bf4 d5 Nf3 c5 c3
d4 Nf6 Bf4 d5 Nf3 c5 dxc5
d4 Nf6 Bf4 d5 Nf3 c5 e3
d4 Nf6 Bf4 d5 Nf3 c6
d4 Nf6 Bf4 d5 Nf3 c6 Nbd2
d4 Nf6 Bf4 d5 Nf3 c6 c3
d4 Nf6 Bf4 d5 Nf3 c6 e3
d4 Nf6 Bf4 d5 Nf3 c6 h3
d4 Nf6 Bf4 d5 Nf3 e6
d4 Nf6 Bf4 d5 Nf3 e6 Nbd2
d4 Nf6 Bf4 d5 Nf3 e6 c3
d4 Nf6 Bf4 d5 Nf3 e6 e3
d4 Nf6 Bf4 d5 Nf3 g6
d4 Nf6 Bf4 d5 Nf3 g6 Nc3
d4 Nf6 Bf4 d5 Nf3 g6 c3
d4 Nf6 Bf4 d5 Nf3 g6 c4
d4 Nf6 Bf4 d5 Nf3 g6 e3
d4 Nf6 Bf4 d5 Nf3 g6 h3
d4 Nf6 Bf4 d5 e3
d4 Nf6 Bf4 d5 e3 Bf5
d4 Nf6 Bf4 d5 e3 Bf5 Bd3
d4 Nf6 Bf4 d5 e3 Bf5 Nd2
d4 Nf6 Bf4 d5 e3 Bf5 Nf3
d4 Nf6 Bf4 d5 e3 Bf5 c3
d4 Nf6 Bf4 d5 e3 Bf5 c4
d4 Nf6 Bf4 d5 e3 c5
d4 Nf6 Bf4 d5 e3 c5 Nc3
d4 Nf6 Bf4 d5 e3 c5 Nd2
d4 Nf6 Bf4 d5 e3 c5 Nf3
d4 Nf6 Bf4 d5 e3 c5 c3
d4 Nf6 Bf4 d5 e3 c5 dxc5
d4 Nf6 Bf4 d5 e3 c6
d4 Nf6 Bf4 d5 e3 c6 Bd3
d4 Nf6 Bf4 d5 e3 c6 Nd2
d4 Nf6 Bf4 d5 e3 c6 Nf3
d4 Nf6 Bf4 d5 e3 c6 c3
d4 Nf6 Bf4 d5 e3 c6 c4
d4 Nf6 Bf4 d5 e3 e6
d4 Nf6 Bf4 d5 e3 e6 Bd3
d4 Nf6 Bf4 d5 e3 e6 Nd2
d4 Nf6 Bf4 d5 e3 e6 Nf3
d4 Nf6 Bf4 d5 e3 e6 c3
d4 Nf6 Bf4 d5 e3 e6 c4
d4 Nf6 Bf4 d5 e3 g6
d4 Nf6 Bf4 d5 e3 g6 Nc3
d4 Nf6 Bf4 d5 e3 g6 Nd2
d4 Nf6 Bf4 d5 e3 g6 Nf3
d4 Nf6 Bf4 d5 e3 g6 c4
d4 Nf6 Bf4 d5 e3 g6 h3
d4 Nf6 Bf4 d6
d4 Nf6 Bf4 d6 Nc3
d4 Nf6 Bf4 d6 Nc3 Bf5
d4 Nf6 Bf4 d6 Nc3 Nbd7
d4 Nf6 Bf4 d6 Nc3 Nbd7 Nf3
d4 Nf6 Bf4 d6 Nc3 Nbd7 e4
d4 Nf6 Bf4 d6 Nc3 Nc6
d4 Nf6 Bf4 d6 Nc3 c6
d4 Nf6 Bf4 d6 Nc3 c6 Nf3
d4 Nf6 Bf4 d6 Nc3 c6 Qd2
d4 Nf6 Bf4 d6 Nc3 c6 e4
d4 Nf6 Bf4 d6 Nc3 g6
d4 Nf6 Bf4 d6 Nc3 g6 Qd2
d4 Nf6 Bf4 d6 Nc3 g6 e4
d4 Nf6 Bf4 d6 Nf3
d4 Nf6 Bf4 d6 Nf3 Bg4
d4 Nf6 Bf4 d6 Nf3 Bg4 Nbd2
d4 Nf6 Bf4 d6 Nf3 Bg4 e3
d4 Nf6 Bf4 d6 Nf3 Nbd7
d4 Nf6 Bf4 d6 Nf3 Nbd7 Nc3
d4 Nf6 Bf4 d6 Nf3 Nbd7 c3
d4 Nf6 Bf4 d6 Nf3 Nbd7 e3
d4 Nf6 Bf4 d6 Nf3 Nbd7 h3
d4 Nf6 Bf4 d6 Nf3 Nh5
d4 Nf6 Bf4 d6 Nf3 Nh5 Bc1
d4 Nf6 Bf4 d6 Nf3 Nh5 Bd2
d4 Nf6 Bf4 d6 Nf3 Nh5 Bg5
d4 Nf6 Bf4 d6 Nf3 c5
d4 Nf6 Bf4 d6 Nf3 g6
d4 Nf6 Bf4 d6 Nf3 g6 Nbd2
d4 Nf6 Bf4 d6 Nf3 g6 Nc3
d4 Nf6 Bf4 d6 Nf3 g6 c3
d4 Nf6 Bf4 d6 Nf3 g6 e3
d4 Nf6 Bf4 d6 Nf3 g6 h3
d4 Nf6 Bf4 d6 c4
d4 Nf6 Bf4 d6 e3
d4 Nf6 Bf4 d6 e3 Nbd7
d4 Nf6 Bf4 d6 e3 Nbd7 Nf3
d4 Nf6 Bf4 d6 e3 Nbd7 h3
d4 Nf6 Bf4 d6 e3 Nc6
d4 Nf6 Bf4 d6 e3 c5
d4 Nf6 Bf4 d6 e3 c6
d4 Nf6 Bf4 d6 e3 g6
d4 Nf6 Bf4 d6 e3 g6 Be2
d4 Nf6 Bf4 d6 e3 g6 Nf3
d4 Nf6 Bf4 d6 e3 g6 c3
d4 Nf6 Bf4 d6 e3 g6 h3
d4 Nf6 Bf4 d6 h3
d4 Nf6 Bf4 e6
d4 Nf6 Bf4 e6 Nc3
d4 Nf6 Bf4 e6 Nf3
d4 Nf6 Bf4 e6 Nf3 Be7
d4 Nf6 Bf4 e6 Nf3 Be7 Nbd2
d4 Nf6 Bf4 e6 Nf3 Be7 c3
d4 Nf6 Bf4 e6 Nf3 Be7 c4
d4 Nf6 Bf4 e6 Nf3 Be7 e3
d4 Nf6 Bf4 e6 Nf3 Be7 h3
d4 Nf6 Bf4 e6 Nf3 b6
d4 Nf6 Bf4 e6 Nf3 b6 Nbd2
d4 Nf6 Bf4 e6 Nf3 b6 e3
d4 Nf6 Bf4 e6 Nf3 b6 h3
d4 Nf6 Bf4 e6 Nf3 c5
d4 Nf6 Bf4 e6 Nf3 c5 c3
d4 Nf6 Bf4 e6 Nf3 c5 e3
d4 Nf6 Bf4 e6 Nf3 d5
d4 Nf6 Bf4 e6 Nf3 d5 Nbd2
d4 Nf6 Bf4 e6 Nf3 d5 c3
d4 Nf6 Bf4 e6 Nf3 d5 e3
d4 Nf6 Bf4 e6 e3
d4 Nf6 Bf4 e6 e3 Be7
d4 Nf6 Bf4 e6 e3 Be7 Bd3
d4 Nf6 Bf4 e6 e3 Be7 Nd2
d4 Nf6 Bf4 e6 e3 Be7 Nf3
d4 Nf6 Bf4 e6 e3 Be7 c4
d4 Nf6 Bf4 e6 e3 Be7 h3
d4 Nf6 Bf4 e6 e3 b6
d4 Nf6 Bf4 e6 e3 b6 Bd3
d4 Nf6 Bf4 e6 e3 b6 Nd2
d4 Nf6 Bf4 e6 e3 b6 Nf3
d4 Nf6 Bf4 e6 e3 b6 Qf3
d4 Nf6 Bf4 e6 e3 b6 h3
d4 Nf6 Bf4 e6 e3 c5
d4 Nf6 Bf4 e6 e3 c5 Nc3
d4 Nf6 Bf4 e6 e3 c5 Nd2
d4 Nf6 Bf4 e6 e3 c5 Nf3
d4 Nf6 Bf4 e6 e3 c5 c3
d4 Nf6 Bf4 e6 e3 d5
d4 Nf6 Bf4 e6 e3 d5 Bd3
d4 Nf6 Bf4 e6 e3 d5 Nd2
d4 Nf6 Bf4 e6 e3 d5 Nf3
d4 Nf6 Bf4 e6 e3 d5 c3
d4 Nf6 Bf4 e6 e3 d5 c4
d4 Nf6 Bf4 g6
d4 Nf6 Bf4 g6 Nc3
d4 Nf6 Bf4 g6 Nc3 Bg7
d4 Nf6 Bf4 g6 Nc3 Bg7 Nf3
d4 Nf6 Bf4 g6 Nc3 Bg7 Qd2
d4 Nf6 Bf4 g6 Nc3 Bg7 e4
d4 Nf6 Bf4 g6 Nc3 c5
d4 Nf6 Bf4 g6 Nc3 c5 d5
d4 Nf6 Bf4 g6 Nc3 c5 dxc5
d4 Nf6 Bf4 g6 Nc3 c5 e3
d4 Nf6 Bf4 g6 Nc3 d5
d4 Nf6 Bf4 g6 Nc3 d5 Nb5
d4 Nf6 Bf4 g6 Nc3 d5 Nf3
d4 Nf6 Bf4 g6 Nc3 d5 Qd2
d4 Nf6 Bf4 g6 Nc3 d5 e3
d4 Nf6 Bf4 g6 Nc3 d5 h4
d4 Nf6 Bf4 g6 Nc3 d6
d4 Nf6 Bf4 g6 Nc3 d6 Qd2
d4 Nf6 Bf4 g6 Nc3 d6 e4
d4 Nf6 Bf4 g6 Nd2
d4 Nf6 Bf4 g6 Nd2 Bg7
d4 Nf6 Bf4 g6 Nd2 Bg7 c3
d4 Nf6 Bf4 g6 Nd2 Bg7 e4
d4 Nf6 Bf4 g6 Nd2 c5
d4 Nf6 Bf4 g6 Nd2 d5
d4 Nf6 Bf4 g6 Nf3
d4 Nf6 Bf4 g6 Nf3 Bg7
d4 Nf6 Bf4 g6 Nf3 Bg7 Nbd2
d4 Nf6 Bf4 g6 Nf3 Bg7 Nc3
d4 Nf6 Bf4 g6 Nf3 Bg7 c3
d4 Nf6 Bf4 g6 Nf3 Bg7 e3
d4 Nf6 Bf4 g6 Nf3 Bg7 h3
d4 Nf6 Bf4 g6 Nf3 c5
d4 Nf6 Bf4 g6 Nf3 c5 c3
d4 Nf6 Bf4 g6 Nf3 c5 d5
d4 Nf6 Bf4 g6 Nf3 c5 dxc5
d4 Nf6 Bf4 g6 Nf3 c5 e3
d4 Nf6 Bf4 g6 Nf3 d6
d4 Nf6 Bf4 g6 Nf3 d6 Nbd2
d4 Nf6 Bf4 g6 Nf3 d6 Nc3
d4 Nf6 Bf4 g6 Nf3 d6 c3
d4 Nf6 Bf4 g6 Nf3 d6 e3
d4 Nf6 Bf4 g6 Nf3 d6 h3
d4 Nf6 Bf4 g6 c3
d4 Nf6 Bf4 g6 c3 Bg7
d4 Nf6 Bf4 g6 c3 Bg7 Nd2
d4 Nf6 Bf4 g6 c3 Bg7 Nf3
d4 Nf6 Bf4 g6 c3 Bg7 Qc1
d4 Nf6 Bf4 g6 c3 Bg7 e3
d4 Nf6 Bf4 g6 c3 Bg7 h3
d4 Nf6 Bf4 g6 c3 b6
d4 Nf6 Bf4 g6 c3 d6
d4 Nf6 Bf4 g6 e3
d4 Nf6 Bf4 g6 e3 Bg7
d4 Nf6 Bf4 g6 e3 Bg7 Be2
d4 Nf6 Bf4 g6 e3 Bg7 Nd2
d4 Nf6 Bf4 g6 e3 Bg7 Nf3
d4 Nf6 Bf4 g6 e3 Bg7 c3
d4 Nf6 Bf4 g6 e3 Bg7 h3
d4 Nf6 Bf4 g6 e3 d6
d4 Nf6 Bf4 g6 e3 d6 Be2
d4 Nf6 Bf4 g6 e3 d6 Nf3
d4 Nf6 Bf4 g6 e3 d6 c3
d4 Nf6 Bf4 g6 e3 d6 h3
d4 Nf6 Bg5
d4 Nf6 Bg5 Ne4
d4 Nf6 Bg5 Ne4 Bf4
d4 Nf6 Bg5 Ne4 Bf4 c5
d4 Nf6 Bg5 Ne4 Bf4 c5 d5
d4 Nf6 Bg5 Ne4 Bf4 c5 dxc5
d4 Nf6 Bg5 Ne4 Bf4 c5 e3
d4 Nf6 Bg5 Ne4 Bf4 c5 f3
d4 Nf6 Bg5 Ne4 Bf4 d5
d4 Nf6 Bg5 Ne4 Bf4 d5 Nd2
d4 Nf6 Bg5 Ne4 Bf4 d5 e3
d4 Nf6 Bg5 Ne4 Bf4 d5 f3
d4 Nf6 Bg5 Ne4 Bf4 d6
d4 Nf6 Bg5 Ne4 Bf4 d6 Nd2
d4 Nf6 Bg5 Ne4 Bf4 d6 Qd3
d4 Nf6 Bg5 Ne4 Bf4 d6 e3
d4 Nf6 Bg5 Ne4 Bf4 d6 f3
d4 Nf6 Bg5 Ne4 Bf4 e6
d4 Nf6 Bg5 Ne4 Bf4 e6 Nd2
d4 Nf6 Bg5 Ne4 Bf4 e6 e3
d4 Nf6 Bg5 Ne4 Bf4 e6 f3
d4 Nf6 Bg5 Ne4 Bh4
d4 Nf6 Bg5 Ne4 Bh4 c5
d4 Nf6 Bg5 Ne4 Bh4 c5 Nd2
d4 Nf6 Bg5 Ne4 Bh4 c5 d5
d4 Nf6 Bg5 Ne4 Bh4 c5 dxc5
d4 Nf6 Bg5 Ne4 Bh4 c5 e3
d4 Nf6 Bg5 Ne4 Bh4 c5 f3
d4 Nf6 Bg5 Ne4 Bh4 c6
d4 Nf6 Bg5 Ne4 Bh4 c6 Nd2
d4 Nf6 Bg5 Ne4 Bh4 c6 Qd3
d4 Nf6 Bg5 Ne4 Bh4 c6 c3
d4 Nf6 Bg5 Ne4 Bh4 c6 f3
d4 Nf6 Bg5 Ne4 Bh4 d5
d4 Nf6 Bg5 Ne4 Bh4 d5 Nd2
d4 Nf6 Bg5 Ne4 Bh4 d5 e3
d4 Nf6 Bg5 Ne4 Bh4 d5 f3
d4 Nf6 Bg5 Ne4 Bh4 g5
d4 Nf6 Bg5 Ne4 Bh4 g5 Bg3
d4 Nf6 Bg5 Ne4 Bh4 g5 Qd3
d4 Nf6 Bg5 Ne4 Bh4 g5 f3
d4 Nf6 Bg5 Ne4 h4
d4 Nf6 Bg5 Ne4 h4 Nxg5
d4 Nf6 Bg5 Ne4 h4 c5
d4 Nf6 Bg5 Ne4 h4 c5 Nd2
d4 Nf6 Bg5 Ne4 h4 c5 d5
d4 Nf6 Bg5 Ne4 h4 c5 dxc5
d4 Nf6 Bg5 Ne4 h4 c5 e3
d4 Nf6 Bg5 Ne4 h4 c6
d4 Nf6 Bg5 Ne4 h4 d5
d4 Nf6 Bg5 Ne4 h4 d5 Nd2
d4 Nf6 Bg5 Ne4 h4 d5 e3
d4 Nf6 Bg5 Ne4 h4 h6
d4 Nf6 Bg5 Ne4 h4 h6 Bf4
d4 Nf6 Bg5 c5
d4 Nf6 Bg5 c5 Bxf6
d4 Nf6 Bg5 c5 Bxf6 exf6
d4 Nf6 Bg5 c5 Bxf6 exf6 Nc3
d4 Nf6 Bg5 c5 Bxf6 exf6 c3
d4 Nf6 Bg5 c5 Bxf6 exf6 d5
d4 Nf6 Bg5 c5 Bxf6 exf6 dxc5
d4 Nf6 Bg5 c5 Bxf6 exf6 e3
d4 Nf6 Bg5 c5 Bxf6 gxf6
d4 Nf6 Bg5 c5 Bxf6 gxf6 c3
d4 Nf6 Bg5 c5 Bxf6 gxf6 d5
d4 Nf6 Bg5 c5 Bxf6 gxf6 dxc5
d4 Nf6 Bg5 c5 Bxf6 gxf6 e3
d4 Nf6 Bg5 c5 Nc3
d4 Nf6 Bg5 c5 Nc3 Qa5
d4 Nf6 Bg5 c5 Nc3 Qa5 Bxf6
d4 Nf6 Bg5 c5 Nc3 Qb6
d4 Nf6 Bg5 c5 Nc3 cxd4
d4 Nf6 Bg5 c5 Nc3 cxd4 Bxf6
d4 Nf6 Bg5 c5 Nc3 cxd4 Qxd4
d4 Nf6 Bg5 c5 Nc3 d5
d4 Nf6 Bg5 c5 Nc3 d5 Bxf6
d4 Nf6 Bg5 c5 Nc3 d5 Nf3
d4 Nf6 Bg5 c5 Nc3 d5 dxc5
d4 Nf6 Bg5 c5 Nc3 d5 e3
d4 Nf6 Bg5 c5 Nc3 d5 e4
d4 Nf6 Bg5 c5 Nc3 e6
d4 Nf6 Bg5 c5 d5
d4 Nf6 Bg5 c5 d5 Ne4
d4 Nf6 Bg5 c5 d5 Ne4 Bc1
d4 Nf6 Bg5 c5 d5 Ne4 Bf4
d4 Nf6 Bg5 c5 d5 Ne4 Bh4
d4 Nf6 Bg5 c5 d5 Ne4 h4
d4 Nf6 Bg5 c5 d5 Qb6
d4 Nf6 Bg5 c5 d5 Qb6 Bc1
d4 Nf6 Bg5 c5 d5 Qb6 Bxf6
d4 Nf6 Bg5 c5 d5 Qb6 Nc3
d4 Nf6 Bg5 c5 d5 d6
d4 Nf6 Bg5 c5 d5 d6 Bxf6
d4 Nf6 Bg5 c5 d5 d6 Nc3
d4 Nf6 Bg5 c5 d5 d6 c4
d4 Nf6 Bg5 c5 d5 e5
d4 Nf6 Bg5 c5 d5 e5 Nc3
d4 Nf6 Bg5 c5 d5 e5 c4
d4 Nf6 Bg5 c5 d5 e5 dxe6
d4 Nf6 Bg5 c5 d5 g6
d4 Nf6 Bg5 c5 d5 g6 Bxf6
d4 Nf6 Bg5 c5 d5 g6 Nc3
d4 Nf6 Bg5 c5 dxc5
d4 Nf6 Bg5 c5 dxc5 Na6
d4 Nf6 Bg5 c5 dxc5 Ne4
d4 Nf6 Bg5 c5 dxc5 Qa5+
d4 Nf6 Bg5 c5 dxc5 Qa5+ Nd2
d4 Nf6 Bg5 c5 dxc5 Qa5+ Qd2
d4 Nf6 Bg5 c5 dxc5 Qa5+ c3
d4 Nf6 Bg5 c5 dxc5 e6
d4 Nf6 Bg5 c5 dxc5 e6 Nc3
d4 Nf6 Bg5 c5 dxc5 e6 Nd2
d4 Nf6 Bg5 c5 dxc5 e6 Nf3
d4 Nf6 Bg5 c5 dxc5 e6 e3
d4 Nf6 Bg5 d5
d4 Nf6 Bg5 d5 Bxf6
d4 Nf6 Bg5 d5 Bxf6 exf6
d4 Nf6 Bg5 d5 Bxf6 exf6 e3
d4 Nf6 Bg5 d5 Bxf6 exf6 g3
d4 Nf6 Bg5 d5 Bxf6 gxf6
d4 Nf6 Bg5 d5 Bxf6 gxf6 Nc3
d4 Nf6 Bg5 d5 Bxf6 gxf6 Nf3
d4 Nf6 Bg5 d5 Bxf6 gxf6 c4
d4 Nf6 Bg5 d5 Bxf6 gxf6 e3
d4 Nf6 Bg5 d5 Bxf6 gxf6 g3
d4 Nf6 Bg5 d5 Nc3
d4 Nf6 Bg5 d5 Nc3 Bf5
d4 Nf6 Bg5 d5 Nc3 Bf5 Bxf6
d4 Nf6 Bg5 d5 Nc3 Bf5 Nf3
d4 Nf6 Bg5 d5 Nc3 Bf5 e3
d4 Nf6 Bg5 d5 Nc3 Bf5 f3
d4 Nf6 Bg5 d5 Nc3 Nbd7
d4 Nf6 Bg5 d5 Nc3 Nbd7 Nf3
d4 Nf6 Bg5 d5 Nc3 Nbd7 Qd2
d4 Nf6 Bg5 d5 Nc3 Nbd7 Qd3
d4 Nf6 Bg5 d5 Nc3 Nbd7 e3
d4 Nf6 Bg5 d5 Nc3 Nbd7 f3
d4 Nf6 Bg5 d5 Nc3 c5
d4 Nf6 Bg5 d5 Nc3 c5 Bxf6
d4 Nf6 Bg5 d5 Nc3 c5 Nf3
d4 Nf6 Bg5 d5 Nc3 c5 dxc5
d4 Nf6 Bg5 d5 Nc3 c5 e3
d4 Nf6 Bg5 d5 Nc3 c5 e4
d4 Nf6 Bg5 d5 Nc3 c6
d4 Nf6 Bg5 d5 Nc3 c6 Bxf6
d4 Nf6 Bg5 d5 Nc3 c6 Nf3
d4 Nf6 Bg5 d5 Nc3 c6 Qd2
d4 Nf6 Bg5 d5 Nc3 c6 Qd3
d4 Nf6 Bg5 d5 Nc3 c6 e3
d4 Nf6 Bg5 d5 Nc3 e6
d4 Nf6 Bg5 d5 Nc3 e6 Nf3
d4 Nf6 Bg5 d5 Nc3 e6 e3
d4 Nf6 Bg5 d5 Nc3 e6 e4
d4 Nf6 Bg5 d5 Nd2
d4 Nf6 Bg5 d5 Nd2 Bf5
d4 Nf6 Bg5 d5 Nd2 Bf5 Bxf6
d4 Nf6 Bg5 d5 Nd2 Bf5 Ngf3
d4 Nf6 Bg5 d5 Nd2 Bf5 c4
d4 Nf6 Bg5 d5 Nd2 Bf5 e3
d4 Nf6 Bg5 d5 Nd2 Nbd7
d4 Nf6 Bg5 d5 Nd2 Nbd7 Ngf3
d4 Nf6 Bg5 d5 Nd2 Nbd7 c4
d4 Nf6 Bg5 d5 Nd2 Nbd7 e3
d4 Nf6 Bg5 d5 Nd2 c5
d4 Nf6 Bg5 d5 Nd2 c5 Bxf6
d4 Nf6 Bg5 d5 Nd2 c5 dxc5
d4 Nf6 Bg5 d5 Nd2 c5 e3
d4 Nf6 Bg5 d5 Nd2 c6
d4 Nf6 Bg5 d5 Nd2 c6 Bxf6
d4 Nf6 Bg5 d5 Nd2 c6 Ngf3
d4 Nf6 Bg5 d5 Nd2 c6 c3
d4 Nf6 Bg5 d5 Nd2 c6 e3
d4 Nf6 Bg5 d5 Nd2 e6
d4 Nf6 Bg5 d5 Nd2 e6 Ngf3
d4 Nf6 Bg5 d5 Nd2 e6 c3
d4 Nf6 Bg5 d5 Nd2 e6 e3
d4 Nf6 Bg5 d5 Nd2 e6 e4
d4 Nf6 Bg5 d5 Nf3
d4 Nf6 Bg5 d5 Nf3 Nbd7
d4 Nf6 Bg5 d5 Nf3 Nbd7 Nbd2
d4 Nf6 Bg5 d5 Nf3 Nbd7 c4
d4 Nf6 Bg5 d5 Nf3 Nbd7 e3
d4 Nf6 Bg5 d5 Nf3 Ne4
d4 Nf6 Bg5 d5 Nf3 Ne4 Be3
d4 Nf6 Bg5 d5 Nf3 Ne4 Bf4
d4 Nf6 Bg5 d5 Nf3 Ne4 Bh4
d4 Nf6 Bg5 d5 Nf3 Ne4 h4
d4 Nf6 Bg5 d5 Nf3 c5
d4 Nf6 Bg5 d5 Nf3 c5 Bxf6
d4 Nf6 Bg5 d5 Nf3 c5 c3
d4 Nf6 Bg5 d5 Nf3 c5 dxc5
d4 Nf6 Bg5 d5 Nf3 c5 e3
d4 Nf6 Bg5 d5 Nf3 c6
d4 Nf6 Bg5 d5 Nf3 c6 Bxf6
d4 Nf6 Bg5 d5 Nf3 c6 Nbd2
d4 Nf6 Bg5 d5 Nf3 c6 c3
d4 Nf6 Bg5 d5 Nf3 c6 e3
d4 Nf6 Bg5 d5 Nf3 e6
d4 Nf6 Bg5 d5 Nf3 e6 Nbd2
d4 Nf6 Bg5 d5 Nf3 e6 c3
d4 Nf6 Bg5 d5 Nf3 e6 c4
d4 Nf6 Bg5 d5 Nf3 e6 e3
d4 Nf6 Bg5 d5 e3
d4 Nf6 Bg5 d5 e3 Nbd7
d4 Nf6 Bg5 d5 e3 Nbd7 Bd3
d4 Nf6 Bg5 d5 e3 Nbd7 Nd2
d4 Nf6 Bg5 d5 e3 Nbd7 Nf3
d4 Nf6 Bg5 d5 e3 Nbd7 c3
d4 Nf6 Bg5 d5 e3 Nbd7 c4
d4 Nf6 Bg5 d5 e3 Ne4
d4 Nf6 Bg5 d5 e3 Ne4 Bf4
d4 Nf6 Bg5 d5 e3 Ne4 Bh4
d4 Nf6 Bg5 d5 e3 Ne4 h4
d4 Nf6 Bg5 d5 e3 c5
d4 Nf6 Bg5 d5 e3 c5 Bxf6
d4 Nf6 Bg5 d5 e3 c5 Nc3
d4 Nf6 Bg5 d5 e3 c5 Nd2
d4 Nf6 Bg5 d5 e3 c5 Nf3
d4 Nf6 Bg5 d5 e3 c5 c3
d4 Nf6 Bg5 d5 e3 c6
d4 Nf6 Bg5 d5 e3 c6 Bd3
d4 Nf6 Bg5 d5 e3 c6 Bxf6
d4 Nf6 Bg5 d5 e3 c6 Nd2
d4 Nf6 Bg5 d5 e3 c6 Nf3
d4 Nf6 Bg5 d5 e3 c6 c3
d4 Nf6 Bg5 d5 e3 e6
d4 Nf6 Bg5 d5 e3 e6 Bd3
d4 Nf6 Bg5 d5 e3 e6 Nd2
d4 Nf6 Bg5 d5 e3 e6 Nf3
d4 Nf6 Bg5 d5 e3 e6 c3
d4 Nf6 Bg5 d5 e3 e6 c4
d4 Nf6 Bg5 e6
d4 Nf6 Bg5 e6 Nc3
d4 Nf6 Bg5 e6 Nc3 Bb4
d4 Nf6 Bg5 e6 Nc3 Be7
d4 Nf6 Bg5 e6 Nc3 c5
d4 Nf6 Bg5 e6 Nc3 d5
d4 Nf6 Bg5 e6 Nc3 d5 Nf3
d4 Nf6 Bg5 e6 Nc3 d5 e3
d4 Nf6 Bg5 e6 Nc3 d5 e4
d4 Nf6 Bg5 e6 Nc3 h6
d4 Nf6 Bg5 e6 Nc3 h6 Bh4
d4 Nf6 Bg5 e6 Nc3 h6 Bxf6
d4 Nf6 Bg5 e6 Nd2
d4 Nf6 Bg5 e6 Nd2 Be7
d4 Nf6 Bg5 e6 Nd2 Be7 Ngf3
d4 Nf6 Bg5 e6 Nd2 Be7 c3
d4 Nf6 Bg5 e6 Nd2 Be7 e3
d4 Nf6 Bg5 e6 Nd2 Be7 e4
d4 Nf6 Bg5 e6 Nd2 c5
d4 Nf6 Bg5 e6 Nd2 c5 Ne4
d4 Nf6 Bg5 e6 Nd2 c5 c3
d4 Nf6 Bg5 e6 Nd2 c5 dxc5
d4 Nf6 Bg5 e6 Nd2 c5 e3
d4 Nf6 Bg5 e6 Nd2 c5 e4
d4 Nf6 Bg5 e6 Nd2 d5
d4 Nf6 Bg5 e6 Nd2 d5 Ngf3
d4 Nf6 Bg5 e6 Nd2 d5 c3
d4 Nf6 Bg5 e6 Nd2 d5 e3
d4 Nf6 Bg5 e6 Nd2 d5 e4
d4 Nf6 Bg5 e6 Nd2 h6
d4 Nf6 Bg5 e6 Nd2 h6 Bf4
d4 Nf6 Bg5 e6 Nd2 h6 Bh4
d4 Nf6 Bg5 e6 Nd2 h6 Bxf6
d4 Nf6 Bg5 e6 Nf3
d4 Nf6 Bg5 e6 Nf3 Be7
d4 Nf6 Bg5 e6 Nf3 Be7 Nbd2
d4 Nf6 Bg5 e6 Nf3 Be7 c4
d4 Nf6 Bg5 e6 Nf3 Be7 e3
d4 Nf6 Bg5 e6 Nf3 b6
d4 Nf6 Bg5 e6 Nf3 b6 Nbd2
d4 Nf6 Bg5 e6 Nf3 b6 c4
d4 Nf6 Bg5 e6 Nf3 b6 e3
d4 Nf6 Bg5 e6 Nf3 b6 e4
d4 Nf6 Bg5 e6 Nf3 b6 g3
d4 Nf6 Bg5 e6 Nf3 c5
d4 Nf6 Bg5 e6 Nf3 c5 Bxf6
d4 Nf6 Bg5 e6 Nf3 c5 Nc3
d4 Nf6 Bg5 e6 Nf3 c5 c3
d4 Nf6 Bg5 e6 Nf3 c5 d5
d4 Nf6 Bg5 e6 Nf3 c5 e3
d4 Nf6 Bg5 e6 Nf3 d5
d4 Nf6 Bg5 e6 Nf3 d5 Nbd2
d4 Nf6 Bg5 e6 Nf3 d5 c3
d4 Nf6 Bg5 e6 Nf3 d5 c4
d4 Nf6 Bg5 e6 Nf3 d5 e3
d4 Nf6 Bg5 e6 Nf3 h6
d4 Nf6 Bg5 e6 Nf3 h6 Bf4
d4 Nf6 Bg5 e6 Nf3 h6 Bh4
d4 Nf6 Bg5 e6 Nf3 h6 Bxf6
d4 Nf6 Bg5 e6 e3
d4 Nf6 Bg5 e6 e3 Be7
d4 Nf6 Bg5 e6 e3 Be7 Bd3
d4 Nf6 Bg5 e6 e3 Be7 Nd2
d4 Nf6 Bg5 e6 e3 Be7 Nf3
d4 Nf6 Bg5 e6 e3 Be7 c4
d4 Nf6 Bg5 e6 e3 b6
d4 Nf6 Bg5 e6 e3 b6 Nd2
d4 Nf6 Bg5 e6 e3 b6 Nf3
d4 Nf6 Bg5 e6 e3 b6 Qf3
d4 Nf6 Bg5 e6 e3 b6 c4
d4 Nf6 Bg5 e6 e3 b6 f4
d4 Nf6 Bg5 e6 e3 c5
d4 Nf6 Bg5 e6 e3 c5 Nd2
d4 Nf6 Bg5 e6 e3 c5 Nf3
d4 Nf6 Bg5 e6 e3 c5 c3
d4 Nf6 Bg5 e6 e3 c5 dxc5
d4 Nf6 Bg5 e6 e3 d5
d4 Nf6 Bg5 e6 e3 d5 Bd3
d4 Nf6 Bg5 e6 e3 d5 Nd2
d4 Nf6 Bg5 e6 e3 d5 Nf3
d4 Nf6 Bg5 e6 e3 d5 c3
d4 Nf6 Bg5 e6 e3 d5 c4
d4 Nf6 Bg5 e6 e3 h6
d4 Nf6 Bg5 e6 e3 h6 Bf4
d4 Nf6 Bg5 e6 e3 h6 Bh4
d4 Nf6 Bg5 e6 e3 h6 Bxf6
d4 Nf6 Bg5 e6 e4
d4 Nf6 Bg5 e6 e4 Be7
d4 Nf6 Bg5 e6 e4 Be7 Bd3
d4 Nf6 Bg5 e6 e4 Be7 Bxf6
d4 Nf6 Bg5 e6 e4 Be7 Nc3
d4 Nf6 Bg5 e6 e4 Be7 Nd2
d4 Nf6 Bg5 e6 e4 Be7 e5
d4 Nf6 Bg5 e6 e4 c5
d4 Nf6 Bg5 e6 e4 c5 Bxf6
d4 Nf6 Bg5 e6 e4 c5 Nc3
d4 Nf6 Bg5 e6 e4 c5 c3
d4 Nf6 Bg5 e6 e4 c5 d5
d4 Nf6 Bg5 e6 e4 c5 e5
d4 Nf6 Bg5 e6 e4 d5
d4 Nf6 Bg5 e6 e4 d5 Nc3
d4 Nf6 Bg5 e6 e4 d5 Nd2
d4 Nf6 Bg5 e6 e4 d5 e5
d4 Nf6 Bg5 e6 e4 d5 exd5
d4 Nf6 Bg5 e6 e4 d6
d4 Nf6 Bg5 e6 e4 d6 Bd3
d4 Nf6 Bg5 e6 e4 d6 Nc3
d4 Nf6 Bg5 e6 e4 d6 Nf3
d4 Nf6 Bg5 e6 e4 h6
d4 Nf6 Bg5 e6 e4 h6 Bxf6
d4 Nf6 Bg5 g6
d4 Nf6 Bg5 g6 Bxf6
d4 Nf6 Bg5 g6 Bxf6 exf6
d4 Nf6 Bg5 g6 Bxf6 exf6 Nf3
d4 Nf6 Bg5 g6 Bxf6 exf6 c4
d4 Nf6 Bg5 g6 Bxf6 exf6 e3
d4 Nf6 Bg5 g6 Bxf6 exf6 e4
d4 Nf6 Bg5 g6 Bxf6 exf6 g3
d4 Nf6 Bg5 g6 Nc3
d4 Nf6 Bg5 g6 Nc3 Bg7
d4 Nf6 Bg5 g6 Nc3 Bg7 Qd2
d4 Nf6 Bg5 g6 Nc3 Bg7 e4
d4 Nf6 Bg5 g6 Nc3 d5
d4 Nf6 Bg5 g6 Nc3 d5 Bxf6
d4 Nf6 Bg5 g6 Nc3 d5 Nf3
d4 Nf6 Bg5 g6 Nc3 d5 Qd2
d4 Nf6 Bg5 g6 Nc3 d5 e3
d4 Nf6 Bg5 g6 Nc3 d5 f3
d4 Nf6 Bg5 g6 Nc3 d6
d4 Nf6 Bg5 g6 Nd2
d4 Nf6 Bg5 g6 Nd2 Bg7
d4 Nf6 Bg5 g6 Nd2 Bg7 Ngf3
d4 Nf6 Bg5 g6 Nd2 Bg7 c3
d4 Nf6 Bg5 g6 Nd2 Bg7 e3
d4 Nf6 Bg5 g6 Nd2 Bg7 e4
d4 Nf6 Bg5 g6 Nd2 d5
d4 Nf6 Bg5 g6 Nd2 d5 Bxf6
d4 Nf6 Bg5 g6 Nd2 d5 Ngf3
d4 Nf6 Bg5 g6 Nd2 d5 c3
d4 Nf6 Bg5 g6 Nd2 d5 e3
d4 Nf6 Bg5 g6 Nf3
d4 Nf6 Bg5 g6 Nf3 Bg7
d4 Nf6 Bg5 g6 Nf3 Bg7 Nbd2
d4 Nf6 Bg5 g6 Nf3 Bg7 c3
d4 Nf6 Bg5 g6 Nf3 Bg7 e3
d4 Nf6 Bg5 g6 Nf3 Ne4
d4 Nf6 Bg5 g6 Nf3 Ne4 Bf4
d4 Nf6 Bg5 g6 Nf3 Ne4 Bh4
d4 Nf6 Bg5 g6 Nf3 Ne4 h4
d4 Nf6 Bg5 g6 c4
d4 Nf6 Nc3
d4 Nf6 Nc3 c5
d4 Nf6 Nc3 c5 Bg5
d4 Nf6 Nc3 c5 Nf3
d4 Nf6 Nc3 c5 d5
d4 Nf6 Nc3 c5 d5 Qa5
d4 Nf6 Nc3 c5 d5 Qa5 Bd2
d4 Nf6 Nc3 c5 d5 d6
d4 Nf6 Nc3 c5 d5 d6 Bg5
d4 Nf6 Nc3 c5 d5 d6 Nf3
d4 Nf6 Nc3 c5 d5 d6 e4
d4 Nf6 Nc3 c5 d5 d6 g3
d4 Nf6 Nc3 c5 d5 e5
d4 Nf6 Nc3 c5 d5 e5 dxe6
d4 Nf6 Nc3 c5 d5 e5 e4
d4 Nf6 Nc3 c5 d5 e6
d4 Nf6 Nc3 c5 d5 e6 Bg5
d4 Nf6 Nc3 c5 d5 e6 Nf3
d4 Nf6 Nc3 c5 d5 e6 e4
d4 Nf6 Nc3 c5 d5 g6
d4 Nf6 Nc3 c5 d5 g6 Nf3
d4 Nf6 Nc3 c5 d5 g6 e4
d4 Nf6 Nc3 c5 d5 g6 g3
d4 Nf6 Nc3 c5 dxc5
d4 Nf6 Nc3 c5 dxc5 Na6
d4 Nf6 Nc3 c5 dxc5 Qa5
d4 Nf6 Nc3 c5 dxc5 e5
d4 Nf6 Nc3 c5 dxc5 e6
d4 Nf6 Nc3 c5 dxc5 e6 e4
d4 Nf6 Nc3 c5 e3
d4 Nf6 Nc3 d5
d4 Nf6 Nc3 d5 Bf4
d4 Nf6 Nc3 d5 Bf4 Bf5
d4 Nf6 Nc3 d5 Bf4 Bf5 Nb5
d4 Nf6 Nc3 d5 Bf4 Bf5 Nf3
d4 Nf6 Nc3 d5 Bf4 Bf5 e3
d4 Nf6 Nc3 d5 Bf4 Bf5 f3
d4 Nf6 Nc3 d5 Bf4 a6
d4 Nf6 Nc3 d5 Bf4 a6 Nf3
d4 Nf6 Nc3 d5 Bf4 a6 e3
d4 Nf6 Nc3 d5 Bf4 c5
d4 Nf6 Nc3 d5 Bf4 c5 e3
d4 Nf6 Nc3 d5 Bf4 c5 e4
d4 Nf6 Nc3 d5 Bf4 e6
d4 Nf6 Nc3 d5 Bf4 e6 Nb5
d4 Nf6 Nc3 d5 Bf4 e6 e3
d4 Nf6 Nc3 d5 Bf4 g6
d4 Nf6 Nc3 d5 Bf4 g6 Nb5
d4 Nf6 Nc3 d5 Bf4 g6 Nf3
d4 Nf6 Nc3 d5 Bf4 g6 Qd2
d4 Nf6 Nc3 d5 Bf4 g6 e3
d4 Nf6 Nc3 d5 Bf4 g6 h4
d4 Nf6 Nc3 d5 Bg5
d4 Nf6 Nc3 d5 Bg5 Bf5
d4 Nf6 Nc3 d5 Bg5 Bf5 Bxf6
d4 Nf6 Nc3 d5 Bg5 Bf5 Nf3
d4 Nf6 Nc3 d5 Bg5 Bf5 e3
d4 Nf6 Nc3 d5 Bg5 Bf5 f3
d4 Nf6 Nc3 d5 Bg5 Nbd7
d4 Nf6 Nc3 d5 Bg5 Nbd7 Nf3
d4 Nf6 Nc3 d5 Bg5 Nbd7 Qd2
d4 Nf6 Nc3 d5 Bg5 Nbd7 Qd3
d4 Nf6 Nc3 d5 Bg5 Nbd7 e3
d4 Nf6 Nc3 d5 Bg5 Nbd7 f3
d4 Nf6 Nc3 d5 Bg5 c5
d4 Nf6 Nc3 d5 Bg5 c5 Bxf6
d4 Nf6 Nc3 d5 Bg5 c5 Nf3
d4 Nf6 Nc3 d5 Bg5 c5 dxc5
d4 Nf6 Nc3 d5 Bg5 c5 e3
d4 Nf6 Nc3 d5 Bg5 c5 e4
d4 Nf6 Nc3 d5 Bg5 c6
d4 Nf6 Nc3 d5 Bg5 c6 Bxf6
d4 Nf6 Nc3 d5 Bg5 c6 Nf3
d4 Nf6 Nc3 d5 Bg5 c6 Qd2
d4 Nf6 Nc3 d5 Bg5 c6 Qd3
d4 Nf6 Nc3 d5 Bg5 c6 e3
d4 Nf6 Nc3 d5 Bg5 e6
d4 Nf6 Nc3 d5 Bg5 e6 Nf3
d4 Nf6 Nc3 d5 Bg5 e6 e3
d4 Nf6 Nc3 d5 Bg5 e6 e4
d4 Nf6 Nc3 d5 Nf3
d4 Nf6 Nc3 d5 Nf3 Bf5
d4 Nf6 Nc3 d5 Nf3 Bf5 Bf4
d4 Nf6 Nc3 d5 Nf3 Bf5 Bg5
d4 Nf6 Nc3 d5 Nf3 Bf5 Nh4
d4 Nf6 Nc3 d5 Nf3 Bf5 e3
d4 Nf6 Nc3 d5 Nf3 Bf5 g3
d4 Nf6 Nc3 d5 Nf3 c5
d4 Nf6 Nc3 d5 Nf3 c5 Bf4
d4 Nf6 Nc3 d5 Nf3 c5 Bg5
d4 Nf6 Nc3 d5 Nf3 c5 dxc5
d4 Nf6 Nc3 d5 Nf3 c5 e3
d4 Nf6 Nc3 d5 Nf3 c6
d4 Nf6 Nc3 d5 Nf3 e6
d4 Nf6 Nc3 d5 Nf3 e6 Bf4
d4 Nf6 Nc3 d5 Nf3 e6 Bg5
d4 Nf6 Nc3 d5 Nf3 e6 g3
d4 Nf6 Nc3 d5 Nf3 g6
d4 Nf6 Nc3 d5 Nf3 g6 Bf4
d4 Nf6 Nc3 d5 Nf3 g6 Bg5
d4 Nf6 Nc3 d5 e4
d4 Nf6 Nc3 d5 e4 Nxe4
d4 Nf6 Nc3 d5 e4 Nxe4 Nxe4
d4 Nf6 Nc3 d5 e4 dxe4
d4 Nf6 Nc3 d5 e4 dxe4 Bg5
d4 Nf6 Nc3 d5 e4 dxe4 f3
d4 Nf6 Nc3 d5 e4 e6
d4 Nf6 Nc3 d6
d4 Nf6 Nc3 d6 Bf4
d4 Nf6 Nc3 d6 Bg5
d4 Nf6 Nc3 d6 Bg5 Nbd7
d4 Nf6 Nc3 d6 Bg5 Nbd7 Nf3
d4 Nf6 Nc3 d6 Bg5 Nbd7 Qd2
d4 Nf6 Nc3 d6 Bg5 Nbd7 e4
d4 Nf6 Nc3 d6 Bg5 c6
d4 Nf6 Nc3 d6 Bg5 g6
d4 Nf6 Nc3 d6 Nf3
d4 Nf6 Nc3 d6 e4
d4 Nf6 Nc3 d6 e4 Nbd7
d4 Nf6 Nc3 d6 e4 Nbd7 Be3
d4 Nf6 Nc3 d6 e4 Nbd7 Nf3
d4 Nf6 Nc3 d6 e4 Nbd7 f4
d4 Nf6 Nc3 d6 e4 Nbd7 g3
d4 Nf6 Nc3 d6 e4 Nbd7 g4
d4 Nf6 Nc3 d6 e4 c6
d4 Nf6 Nc3 d6 e4 c6 Nf3
d4 Nf6 Nc3 d6 e4 c6 a4
d4 Nf6 Nc3 d6 e4 c6 f3
d4 Nf6 Nc3 d6 e4 c6 f4
d4 Nf6 Nc3 d6 e4 c6 g3
d4 Nf6 Nc3 d6 e4 e5
d4 Nf6 Nc3 d6 e4 e5 Nf3
d4 Nf6 Nc3 d6 e4 e5 Nge2
d4 Nf6 Nc3 d6 e4 e5 dxe5
d4 Nf6 Nc3 d6 e4 g6
d4 Nf6 Nc3 d6 e4 g6 Be3
d4 Nf6 Nc3 d6 e4 g6 Bg5
d4 Nf6 Nc3 d6 e4 g6 Nf3
d4 Nf6 Nc3 d6 e4 g6 f4
d4 Nf6 Nc3 d6 e4 g6 g3
d4 Nf6 Nc3 d6 g3
d4 Nf6 Nc3 e6
d4 Nf6 Nc3 e6 Bf4
d4 Nf6 Nc3 e6 Bf4 Bb4
d4 Nf6 Nc3 e6 Bf4 Bb4 Qd3
d4 Nf6 Nc3 e6 Bf4 Bb4 a3
d4 Nf6 Nc3 e6 Bf4 Bb4 e3
d4 Nf6 Nc3 e6 Bf4 a6
d4 Nf6 Nc3 e6 Bf4 b6
d4 Nf6 Nc3 e6 Bf4 c5
d4 Nf6 Nc3 e6 Bf4 d5
d4 Nf6 Nc3 e6 Bg5
d4 Nf6 Nc3 e6 Bg5 Bb4
d4 Nf6 Nc3 e6 Bg5 Be7
d4 Nf6 Nc3 e6 Bg5 c5
d4 Nf6 Nc3 e6 Bg5 d5
d4 Nf6 Nc3 e6 Bg5 d5 Nf3
d4 Nf6 Nc3 e6 Bg5 d5 e3
d4 Nf6 Nc3 e6 Bg5 d5 e4
d4 Nf6 Nc3 e6 Bg5 h6
d4 Nf6 Nc3 e6 Bg5 h6 Bh4
d4 Nf6 Nc3 e6 Bg5 h6 Bxf6
d4 Nf6 Nc3 e6 Nf3
d4 Nf6 Nc3 e6 a3
d4 Nf6 Nc3 e6 e4
d4 Nf6 Nc3 e6 e4 Bb4
d4 Nf6 Nc3 e6 e4 c5
d4 Nf6 Nc3 e6 e4 d5
d4 Nf6 Nc3 e6 e4 d5 Bg5
d4 Nf6 Nc3 e6 e4 d5 e5
d4 Nf6 Nc3 e6 e4 d5 exd5
d4 Nf6 Nc3 g6
d4 Nf6 Nc3 g6 Bf4
d4 Nf6 Nc3 g6 Bg5
d4 Nf6 Nc3 g6 e4
d4 Nf6 Nc3 g6 e4 c5
d4 Nf6 Nc3 g6 e4 d5
d4 Nf6 Nc3 g6 e4 d5 Bd3
d4 Nf6 Nc3 g6 e4 d5 e5
d4 Nf6 Nc3 g6 e4 d5 exd5
d4 Nf6 Nc3 g6 e4 d6
d4 Nf6 Nc3 g6 e4 d6 Be3
d4 Nf6 Nc3 g6 e4 d6 Bg5
d4 Nf6 Nc3 g6 e4 d6 Nf3
d4 Nf6 Nc3 g6 e4 d6 f4
d4 Nf6 Nc3 g6 e4 d6 g3
d4 Nf6 Nf3
d4 Nf6 Nf3 c5
d4 Nf6 Nf3 c5 c3
d4 Nf6 Nf3 c5 c3 b6
d4 Nf6 Nf3 c5 c3 b6 Bf4
d4 Nf6 Nf3 c5 c3 b6 Bg5
d4 Nf6 Nf3 c5 c3 b6 dxc5
d4 Nf6 Nf3 c5 c3 b6 e3
d4 Nf6 Nf3 c5 c3 b6 g3
d4 Nf6 Nf3 c5 c3 cxd4
d4 Nf6 Nf3 c5 c3 cxd4 cxd4
d4 Nf6 Nf3 c5 c3 d5
d4 Nf6 Nf3 c5 c3 d5 Bf4
d4 Nf6 Nf3 c5 c3 d5 Bg5
d4 Nf6 Nf3 c5 c3 d5 dxc5
d4 Nf6 Nf3 c5 c3 d5 e3
d4 Nf6 Nf3 c5 c3 d5 g3
d4 Nf6 Nf3 c5 c3 e6
d4 Nf6 Nf3 c5 c3 e6 Bf4
d4 Nf6 Nf3 c5 c3 e6 Bg5
d4 Nf6 Nf3 c5 c3 e6 Nbd2
d4 Nf6 Nf3 c5 c3 e6 e3
d4 Nf6 Nf3 c5 c3 e6 g3
d4 Nf6 Nf3 c5 c3 g6
d4 Nf6 Nf3 c5 c3 g6 Bf4
d4 Nf6 Nf3 c5 c3 g6 Bg5
d4 Nf6 Nf3 c5 c3 g6 dxc5
d4 Nf6 Nf3 c5 c3 g6 e3
d4 Nf6 Nf3 c5 c3 g6 g3
d4 Nf6 Nf3 c5 c4
d4 Nf6 Nf3 c5 c4 cxd4
d4 Nf6 Nf3 c5 c4 cxd4 Nxd4
d4 Nf6 Nf3 c5 c4 e6
d4 Nf6 Nf3 c5 c4 e6 Nc3
d4 Nf6 Nf3 c5 c4 e6 d5
d4 Nf6 Nf3 c5 c4 e6 e3
d4 Nf6 Nf3 c5 c4 e6 g3
d4 Nf6 Nf3 c5 c4 g6
d4 Nf6 Nf3 c5 c4 g6 Nc3
d4 Nf6 Nf3 c5 c4 g6 d5
d4 Nf6 Nf3 c5 c4 g6 dxc5
d4 Nf6 Nf3 c5 c4 g6 e3
d4 Nf6 Nf3 c5 c4 g6 g3
d4 Nf6 Nf3 c5 d5
d4 Nf6 Nf3 c5 d5 b5
d4 Nf6 Nf3 c5 d5 b5 Bg5
d4 Nf6 Nf3 c5 d5 b5 a4
d4 Nf6 Nf3 c5 d5 b5 c3
d4 Nf6 Nf3 c5 d5 b5 c4
d4 Nf6 Nf3 c5 d5 b5 e4
d4 Nf6 Nf3 c5 d5 d6
d4 Nf6 Nf3 c5 d5 d6 Nc3
d4 Nf6 Nf3 c5 d5 d6 c4
d4 Nf6 Nf3 c5 d5 d6 g3
d4 Nf6 Nf3 c5 d5 e6
d4 Nf6 Nf3 c5 d5 e6 Nc3
d4 Nf6 Nf3 c5 d5 e6 c4
d4 Nf6 Nf3 c5 d5 g6
d4 Nf6 Nf3 c5 d5 g6 Nc3
d4 Nf6 Nf3 c5 d5 g6 c4
d4 Nf6 Nf3 c5 d5 g6 g3
d4 Nf6 Nf3 c5 e3
d4 Nf6 Nf3 c5 e3 b6
d4 Nf6 Nf3 c5 e3 b6 Bd3
d4 Nf6 Nf3 c5 e3 b6 Be2
d4 Nf6 Nf3 c5 e3 b6 Nbd2
d4 Nf6 Nf3 c5 e3 b6 b3
d4 Nf6 Nf3 c5 e3 b6 c4
d4 Nf6 Nf3 c5 e3 cxd4
d4 Nf6 Nf3 c5 e3 cxd4 exd4
d4 Nf6 Nf3 c5 e3 d5
d4 Nf6 Nf3 c5 e3 d5 Nbd2
d4 Nf6 Nf3 c5 e3 d5 b3
d4 Nf6 Nf3 c5 e3 d5 c3
d4 Nf6 Nf3 c5 e3 d5 c4
d4 Nf6 Nf3 c5 e3 d5 dxc5
d4 Nf6 Nf3 c5 e3 e6
d4 Nf6 Nf3 c5 e3 e6 Bd3
d4 Nf6 Nf3 c5 e3 e6 Be2
d4 Nf6 Nf3 c5 e3 e6 Nbd2
d4 Nf6 Nf3 c5 e3 e6 c3
d4 Nf6 Nf3 c5 e3 e6 c4
d4 Nf6 Nf3 c5 e3 g6
d4 Nf6 Nf3 c5 e3 g6 Bd3
d4 Nf6 Nf3 c5 e3 g6 Be2
d4 Nf6 Nf3 c5 e3 g6 c3
d4 Nf6 Nf3 c5 e3 g6 c4
d4 Nf6 Nf3 c5 e3 g6 dxc5
d4 Nf6 Nf3 c5 g3
d4 Nf6 Nf3 c5 g3 b6
d4 Nf6 Nf3 c5 g3 cxd4
d4 Nf6 Nf3 c5 g3 cxd4 Bg2
d4 Nf6 Nf3 c5 g3 cxd4 Nxd4
d4 Nf6 Nf3 c5 g3 cxd4 Qxd4
d4 Nf6 Nf3 c5 g3 d5
d4 Nf6 Nf3 c5 g3 e6
d4 Nf6 Nf3 c5 g3 e6 Bg2
d4 Nf6 Nf3 c5 g3 e6 c3
d4 Nf6 Nf3 c5 g3 e6 c4
d4 Nf6 Nf3 c5 g3 g6
d4 Nf6 Nf3 c5 g3 g6 Bg2
d4 Nf6 Nf3 c5 g3 g6 c3
d4 Nf6 Nf3 c5 g3 g6 c4
d4 Nf6 Nf3 c5 g3 g6 d5
d4 Nf6 Nf3 c5 g3 g6 dxc5
d4 Nf6 Nf3 d5
d4 Nf6 Nf3 d5 Bf4
d4 Nf6 Nf3 d5 Bf4 Bf5
d4 Nf6 Nf3 d5 Bf4 Bf5 Nbd2
d4 Nf6 Nf3 d5 Bf4 Bf5 Nh4
d4 Nf6 Nf3 d5 Bf4 Bf5 c3
d4 Nf6 Nf3 d5 Bf4 Bf5 c4
d4 Nf6 Nf3 d5 Bf4 Bf5 e3
d4 Nf6 Nf3 d5 Bf4 c5
d4 Nf6 Nf3 d5 Bf4 c5 c3
d4 Nf6 Nf3 d5 Bf4 c5 dxc5
d4 Nf6 Nf3 d5 Bf4 c5 e3
d4 Nf6 Nf3 d5 Bf4 c6
d4 Nf6 Nf3 d5 Bf4 c6 Nbd2
d4 Nf6 Nf3 d5 Bf4 c6 c3
d4 Nf6 Nf3 d5 Bf4 c6 e3
d4 Nf6 Nf3 d5 Bf4 c6 h3
d4 Nf6 Nf3 d5 Bf4 e6
d4 Nf6 Nf3 d5 Bf4 e6 Nbd2
d4 Nf6 Nf3 d5 Bf4 e6 c3
d4 Nf6 Nf3 d5 Bf4 e6 e3
d4 Nf6 Nf3 d5 Bf4 g6
d4 Nf6 Nf3 d5 Bf4 g6 Nc3
d4 Nf6 Nf3 d5 Bf4 g6 c3
d4 Nf6 Nf3 d5 Bf4 g6 c4
d4 Nf6 Nf3 d5 Bf4 g6 e3
d4 Nf6 Nf3 d5 Bf4 g6 h3
d4 Nf6 Nf3 d5 Bg5
d4 Nf6 Nf3 d5 Bg5 Nbd7
d4 Nf6 Nf3 d5 Bg5 Nbd7 Nbd2
d4 Nf6 Nf3 d5 Bg5 Nbd7 c4
d4 Nf6 Nf3 d5 Bg5 Nbd7 e3
d4 Nf6 Nf3 d5 Bg5 Ne4
d4 Nf6 Nf3 d5 Bg5 Ne4 Be3
d4 Nf6 Nf3 d5 Bg5 Ne4 Bf4
d4 Nf6 Nf3 d5 Bg5 Ne4 Bh4
d4 Nf6 Nf3 d5 Bg5 Ne4 h4
d4 Nf6 Nf3 d5 Bg5 c5
d4 Nf6 Nf3 d5 Bg5 c5 Bxf6
d4 Nf6 Nf3 d5 Bg5 c5 c3
d4 Nf6 Nf3 d5 Bg5 c5 dxc5
d4 Nf6 Nf3 d5 Bg5 c5 e3
d4 Nf6 Nf3 d5 Bg5 c6
d4 Nf6 Nf3 d5 Bg5 c6 Bxf6
d4 Nf6 Nf3 d5 Bg5 c6 Nbd2
d4 Nf6 Nf3 d5 Bg5 c6 c3
d4 Nf6 Nf3 d5 Bg5 c6 e3
d4 Nf6 Nf3 d5 Bg5 e6
d4 Nf6 Nf3 d5 Bg5 e6 Nbd2
d4 Nf6 Nf3 d5 Bg5 e6 c3
d4 Nf6 Nf3 d5 Bg5 e6 c4
d4 Nf6 Nf3 d5 Bg5 e6 e3
d4 Nf6 Nf3 d5 c4
d4 Nf6 Nf3 d5 c4 c6
d4 Nf6 Nf3 d5 c4 c6 Nc3
d4 Nf6 Nf3 d5 c4 c6 Qb3
d4 Nf6 Nf3 d5 c4 c6 Qc2
d4 Nf6 Nf3 d5 c4 c6 cxd5
d4 Nf6 Nf3 d5 c4 c6 e3
d4 Nf6 Nf3 d5 c4 dxc4
d4 Nf6 Nf3 d5 c4 dxc4 Nc3
d4 Nf6 Nf3 d5 c4 dxc4 Qa4+
d4 Nf6 Nf3 d5 c4 dxc4 e3
d4 Nf6 Nf3 d5 c4 e6
d4 Nf6 Nf3 d5 c4 e6 Bg5
d4 Nf6 Nf3 d5 c4 e6 Nc3
d4 Nf6 Nf3 d5 c4 e6 cxd5
d4 Nf6 Nf3 d5 c4 e6 e3
d4 Nf6 Nf3 d5 c4 e6 g3
d4 Nf6 Nf3 d5 e3
d4 Nf6 Nf3 d5 e3 Bf5
d4 Nf6 Nf3 d5 e3 Bf5 Bd3
d4 Nf6 Nf3 d5 e3 Bf5 Be2
d4 Nf6 Nf3 d5 e3 Bf5 Nbd2
d4 Nf6 Nf3 d5 e3 Bf5 b3
d4 Nf6 Nf3 d5 e3 Bf5 c4
d4 Nf6 Nf3 d5 e3 c5
d4 Nf6 Nf3 d5 e3 c5 Nbd2
d4 Nf6 Nf3 d5 e3 c5 b3
d4 Nf6 Nf3 d5 e3 c5 c3
d4 Nf6 Nf3 d5 e3 c5 c4
d4 Nf6 Nf3 d5 e3 c5 dxc5
d4 Nf6 Nf3 d5 e3 c6
d4 Nf6 Nf3 d5 e3 c6 Bd3
d4 Nf6 Nf3 d5 e3 c6 Be2
d4 Nf6 Nf3 d5 e3 c6 Nbd2
d4 Nf6 Nf3 d5 e3 c6 b3
d4 Nf6 Nf3 d5 e3 c6 c4
d4 Nf6 Nf3 d5 e3 e6
d4 Nf6 Nf3 d5 e3 e6 Bd3
d4 Nf6 Nf3 d5 e3 e6 Be2
d4 Nf6 Nf3 d5 e3 e6 Nbd2
d4 Nf6 Nf3 d5 e3 e6 b3
d4 Nf6 Nf3 d5 e3 e6 c4
d4 Nf6 Nf3 d5 e3 g6
d4 Nf6 Nf3 d5 e3 g6 Bd3
d4 Nf6 Nf3 d5 e3 g6 Be2
d4 Nf6 Nf3 d5 e3 g6 Nbd2
d4 Nf6 Nf3 d5 e3 g6 b3
d4 Nf6 Nf3 d5 e3 g6 c4
d4 Nf6 Nf3 d5 g3
d4 Nf6 Nf3 d5 g3 Bf5
d4 Nf6 Nf3 d5 g3 Bf5 Bg2
d4 Nf6 Nf3 d5 g3 Bf5 Nh4
d4 Nf6 Nf3 d5 g3 Bf5 c4
d4 Nf6 Nf3 d5 g3 c5
d4 Nf6 Nf3 d5 g3 c5 Bg2
d4 Nf6 Nf3 d5 g3 c5 c3
d4 Nf6 Nf3 d5 g3 c5 c4
d4 Nf6 Nf3 d5 g3 c5 dxc5
d4 Nf6 Nf3 d5 g3 c6
d4 Nf6 Nf3 d5 g3 c6 Bg2
d4 Nf6 Nf3 d5 g3 c6 c4
d4 Nf6 Nf3 d5 g3 e6
d4 Nf6 Nf3 d5 g3 e6 Bg2
d4 Nf6 Nf3 d5 g3 e6 c4
d4 Nf6 Nf3 d5 g3 g6
d4 Nf6 Nf3 d5 g3 g6 Bg2
d4 Nf6 Nf3 d5 g3 g6 c4
d4 Nf6 Nf3 d6
d4 Nf6 Nf3 d6 Bf4
d4 Nf6 Nf3 d6 Bf4 Bg4
d4 Nf6 Nf3 d6 Bf4 Bg4 Nbd2
d4 Nf6 Nf3 d6 Bf4 Bg4 e3
d4 Nf6 Nf3 d6 Bf4 Nbd7
d4 Nf6 Nf3 d6 Bf4 Nbd7 Nc3
d4 Nf6 Nf3 d6 Bf4 Nbd7 c3
d4 Nf6 Nf3 d6 Bf4 Nbd7 e3
d4 Nf6 Nf3 d6 Bf4 Nbd7 h3
d4 Nf6 Nf3 d6 Bf4 Nh5
d4 Nf6 Nf3 d6 Bf4 Nh5 Bc1
d4 Nf6 Nf3 d6 Bf4 Nh5 Bd2
d4 Nf6 Nf3 d6 Bf4 Nh5 Bg5
d4 Nf6 Nf3 d6 Bf4 c5
d4 Nf6 Nf3 d6 Bf4 g6
d4 Nf6 Nf3 d6 Bf4 g6 Nbd2
d4 Nf6 Nf3 d6 Bf4 g6 Nc3
d4 Nf6 Nf3 d6 Bf4 g6 c3
d4 Nf6 Nf3 d6 Bf4 g6 e3
d4 Nf6 Nf3 d6 Bf4 g6 h3
d4 Nf6 Nf3 d6 Bg5
d4 Nf6 Nf3 d6 Bg5 Bg4
d4 Nf6 Nf3 d6 Bg5 Nbd7
d4 Nf6 Nf3 d6 Bg5 Nbd7 Nbd2
d4 Nf6 Nf3 d6 Bg5 Nbd7 Nc3
d4 Nf6 Nf3 d6 Bg5 Nbd7 c3
d4 Nf6 Nf3 d6 Bg5 Nbd7 c4
d4 Nf6 Nf3 d6 Bg5 Nbd7 e3
d4 Nf6 Nf3 d6 Bg5 Ne4
d4 Nf6 Nf3 d6 Bg5 g6
d4 Nf6 Nf3 d6 Bg5 g6 Bxf6
d4 Nf6 Nf3 d6 Bg5 g6 Nbd2
d4 Nf6 Nf3 d6 Bg5 h6
d4 Nf6 Nf3 d6 Nc3
d4 Nf6 Nf3 d6 Nc3 Bf5
d4 Nf6 Nf3 d6 Nc3 Bf5 Bg5
d4 Nf6 Nf3 d6 Nc3 Bf5 Nh4
d4 Nf6 Nf3 d6 Nc3 Bf5 e3
d4 Nf6 Nf3 d6 Nc3 Bf5 g3
d4 Nf6 Nf3 d6 Nc3 Bf5 h3
d4 Nf6 Nf3 d6 Nc3 Bg4
d4 Nf6 Nf3 d6 Nc3 Bg4 e4
d4 Nf6 Nf3 d6 Nc3 Bg4 h3
d4 Nf6 Nf3 d6 Nc3 Nbd7
d4 Nf6 Nf3 d6 Nc3 Nbd7 Bf4
d4 Nf6 Nf3 d6 Nc3 Nbd7 e4
d4 Nf6 Nf3 d6 Nc3 d5
d4 Nf6 Nf3 d6 Nc3 d5 Bf4
d4 Nf6 Nf3 d6 Nc3 d5 Bg5
d4 Nf6 Nf3 d6 Nc3 d5 Qd3
d4 Nf6 Nf3 d6 Nc3 g6
d4 Nf6 Nf3 d6 Nc3 g6 Bf4
d4 Nf6 Nf3 d6 Nc3 g6 Bg5
d4 Nf6 Nf3 d6 Nc3 g6 e4
d4 Nf6 Nf3 d6 Nc3 g6 g3
d4 Nf6 Nf3 d6 Nc3 g6 h3
d4 Nf6 Nf3 d6 c4
d4 Nf6 Nf3 d6 c4 Bf5
d4 Nf6 Nf3 d6 c4 Bf5 Nc3
d4 Nf6 Nf3 d6 c4 Bf5 Qb3
d4 Nf6 Nf3 d6 c4 Bf5 g3
d4 Nf6 Nf3 d6 c4 Bg4
d4 Nf6 Nf3 d6 c4 Bg4 Nbd2
d4 Nf6 Nf3 d6 c4 Bg4 Nc3
d4 Nf6 Nf3 d6 c4 Bg4 Qb3
d4 Nf6 Nf3 d6 c4 Bg4 e3
d4 Nf6 Nf3 d6 c4 Bg4 g3
d4 Nf6 Nf3 d6 c4 Nbd7
d4 Nf6 Nf3 d6 c4 Nbd7 Nc3
d4 Nf6 Nf3 d6 c4 Nbd7 g3
d4 Nf6 Nf3 d6 c4 c6
d4 Nf6 Nf3 d6 c4 c6 Nc3
d4 Nf6 Nf3 d6 c4 c6 g3
d4 Nf6 Nf3 d6 c4 g6
d4 Nf6 Nf3 d6 c4 g6 Nc3
d4 Nf6 Nf3 d6 c4 g6 g3
d4 Nf6 Nf3 d6 g3
d4 Nf6 Nf3 d6 g3 Bg4
d4 Nf6 Nf3 d6 g3 Bg4 Bg2
d4 Nf6 Nf3 d6 g3 Nbd7
d4 Nf6 Nf3 d6 g3 Nbd7 Bg2
d4 Nf6 Nf3 d6 g3 Nbd7 Nc3
d4 Nf6 Nf3 d6 g3 Nbd7 c4
d4 Nf6 Nf3 d6 g3 c5
d4 Nf6 Nf3 d6 g3 c5 Bg2
d4 Nf6 Nf3 d6 g3 c5 c3
d4 Nf6 Nf3 d6 g3 c5 c4
d4 Nf6 Nf3 d6 g3 c5 dxc5
d4 Nf6 Nf3 d6 g3 c6
d4 Nf6 Nf3 d6 g3 c6 Bg2
d4 Nf6 Nf3 d6 g3 c6 c4
d4 Nf6 Nf3 d6 g3 g6
d4 Nf6 Nf3 d6 g3 g6 Bg2
d4 Nf6 Nf3 d6 g3 g6 b3
d4 Nf6 Nf3 d6 g3 g6 c4
d4 Nf6 Nf3 e6
d4 Nf6 Nf3 e6 Bf4
d4 Nf6 Nf3 e6 Bf4 Be7
d4 Nf6 Nf3 e6 Bf4 Be7 Nbd2
d4 Nf6 Nf3 e6 Bf4 Be7 c3
d4 Nf6 Nf3 e6 Bf4 Be7 c4
d4 Nf6 Nf3 e6 Bf4 Be7 e3
d4 Nf6 Nf3 e6 Bf4 Be7 h3
d4 Nf6 Nf3 e6 Bf4 b6
d4 Nf6 Nf3 e6 Bf4 b6 Nbd2
d4 Nf6 Nf3 e6 Bf4 b6 e3
d4 Nf6 Nf3 e6 Bf4 b6 h3
d4 Nf6 Nf3 e6 Bf4 c5
d4 Nf6 Nf3 e6 Bf4 c5 c3
d4 Nf6 Nf3 e6 Bf4 c5 e3
d4 Nf6 Nf3 e6 Bf4 d5
d4 Nf6 Nf3 e6 Bf4 d5 Nbd2
d4 Nf6 Nf3 e6 Bf4 d5 c3
d4 Nf6 Nf3 e6 Bf4 d5 e3
d4 Nf6 Nf3 e6 Bg5
d4 Nf6 Nf3 e6 Bg5 Be7
d4 Nf6 Nf3 e6 Bg5 Be7 Nbd2
d4 Nf6 Nf3 e6 Bg5 Be7 c4
d4 Nf6 Nf3 e6 Bg5 Be7 e3
d4 Nf6 Nf3 e6 Bg5 b6
d4 Nf6 Nf3 e6 Bg5 b6 Nbd2
d4 Nf6 Nf3 e6 Bg5 b6 c4
d4 Nf6 Nf3 e6 Bg5 b6 e3
d4 Nf6 Nf3 e6 Bg5 b6 e4
d4 Nf6 Nf3 e6 Bg5 b6 g3
d4 Nf6 Nf3 e6 Bg5 c5
d4 Nf6 Nf3 e6 Bg5 c5 Bxf6
d4 Nf6 Nf3 e6 Bg5 c5 Nc3
d4 Nf6 Nf3 e6 Bg5 c5 c3
d4 Nf6 Nf3 e6 Bg5 c5 d5
d4 Nf6 Nf3 e6 Bg5 c5 e3
d4 Nf6 Nf3 e6 Bg5 d5
d4 Nf6 Nf3 e6 Bg5 d5 Nbd2
d4 Nf6 Nf3 e6 Bg5 d5 c3
d4 Nf6 Nf3 e6 Bg5 d5 c4
d4 Nf6 Nf3 e6 Bg5 d5 e3
d4 Nf6 Nf3 e6 Bg5 h6
d4 Nf6 Nf3 e6 Bg5 h6 Bf4
d4 Nf6 Nf3 e6 Bg5 h6 Bh4
d4 Nf6 Nf3 e6 Bg5 h6 Bxf6
d4 Nf6 Nf3 e6 c4
d4 Nf6 Nf3 e6 c4 Bb4+
d4 Nf6 Nf3 e6 c4 Bb4+ Bd2
d4 Nf6 Nf3 e6 c4 Bb4+ Nbd2
d4 Nf6 Nf3 e6 c4 Bb4+ Nc3
d4 Nf6 Nf3 e6 c4 b6
d4 Nf6 Nf3 e6 c4 b6 Bf4
d4 Nf6 Nf3 e6 c4 b6 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 Bb7
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 Bb7 Nbd2
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 Bb7 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 c5
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 c5 d5
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 Qc2 c5 e4
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 c5
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 c5 Bd3
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 c5 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 d5
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 d5 Nbd2
d4 Nf6 Nf3 e6 c4 b6 a3 Ba6 e3 d5 b3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 Be7
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 Be7 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 Be7 e3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 c5
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 c5 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Bf4 c5 e3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 d5
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 d5 Bg5
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 d5 cxd5
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 g6
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 g6 Qc2
d4 Nf6 Nf3 e6 c4 b6 a3 Bb7 Nc3 g6 d5
d4 Nf6 Nf3 e6 c4 b6 e3
d4 Nf6 Nf3 e6 c4 b6 g3
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 Bb7
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 Bb7 Bg2
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 Bb7 Nc3
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 c5
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 c5 Bg2
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 Qc2 c5 d5
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 b3
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 b3 Bb4+
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 b3 Bb4+ Bd2
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 b3 Bb7
d4 Nf6 Nf3 e6 c4 b6 g3 Ba6 b3 Bb7 Bg2
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Bb4+
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Bb4+ Bd2
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Bb4+ Nbd2
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Be7
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Be7 Nc3
d4 Nf6 Nf3 e6 c4 b6 g3 Bb7 Bg2 Be7 O-O
d4 Nf6 Nf3 e6 c4 c5
d4 Nf6 Nf3 e6 c4 c5 Nc3
d4 Nf6 Nf3 e6 c4 c5 d5
d4 Nf6 Nf3 e6 c4 c5 e3
d4 Nf6 Nf3 e6 c4 c5 g3
d4 Nf6 Nf3 e6 c4 d5
d4 Nf6 Nf3 e6 c4 d5 Bg5
d4 Nf6 Nf3 e6 c4 d5 Nc3
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4 O-O
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4 O-O a3
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4 O-O e3
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4 c6
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bf4 c6 e3
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 O-O
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 O-O Qc2
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 O-O e3
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 h6
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 h6 Bh4
d4 Nf6 Nf3 e6 c4 d5 Nc3 Be7 Bg5 h6 Bxf6
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 dxc4
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 dxc4 a4
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 dxc4 e4
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 h6
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 h6 Bh4
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 Bg5 h6 Bxf6
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 Nbd7
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 Nbd7 Bd3
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 Nbd7 Qc2
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 a6
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 a6 Qc2
d4 Nf6 Nf3 e6 c4 d5 Nc3 c6 e3 a6 b3
d4 Nf6 Nf3 e6 c4 d5 cxd5
d4 Nf6 Nf3 e6 c4 d5 e3
d4 Nf6 Nf3 e6 c4 d5 g3
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Bd6
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Bd6 Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Bd6 Nc3
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Be7
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Be7 Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Bd2 Be7 Qc2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 O-O
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 O-O Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 O-O Qc2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 dxc4
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 dxc4 Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 Bb4+ Nbd2 dxc4 Qc2
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 Nc6
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 Nc6 O-O
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 Nc6 Qa4
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 a6
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 a6 Ne5
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Bg2 a6 O-O
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+ Nbd7
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+ Nbd7 Bg2
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+ Nbd7 Qxc4
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+ c6
d4 Nf6 Nf3 e6 c4 d5 g3 dxc4 Qa4+ c6 Qxc4
d4 Nf6 Nf3 e6 e3
d4 Nf6 Nf3 e6 e3 b6
d4 Nf6 Nf3 e6 e3 b6 Bd3
d4 Nf6 Nf3 e6 e3 b6 Be2
d4 Nf6 Nf3 e6 e3 b6 Nbd2
d4 Nf6 Nf3 e6 e3 b6 b3
d4 Nf6 Nf3 e6 e3 b6 c4
d4 Nf6 Nf3 e6 e3 c5
d4 Nf6 Nf3 e6 e3 c5 Bd3
d4 Nf6 Nf3 e6 e3 c5 Be2
d4 Nf6 Nf3 e6 e3 c5 Nbd2
d4 Nf6 Nf3 e6 e3 c5 c3
d4 Nf6 Nf3 e6 e3 c5 c4
d4 Nf6 Nf3 e6 e3 d5
d4 Nf6 Nf3 e6 e3 d5 Bd3
d4 Nf6 Nf3 e6 e3 d5 Be2
d4 Nf6 Nf3 e6 e3 d5 Nbd2
d4 Nf6 Nf3 e6 e3 d5 b3
d4 Nf6 Nf3 e6 e3 d5 c4
d4 Nf6 Nf3 e6 g3
d4 Nf6 Nf3 e6 g3 b5
d4 Nf6 Nf3 e6 g3 b5 Bg2
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 Be7
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 Be7 Nbd2
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 Be7 O-O
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 c5
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 c5 O-O
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 Bg5 c5 c3
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O Be7
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O Be7 Bg5
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O Be7 a4
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O c5
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O c5 Na3
d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7 O-O c5 c3
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Bb7
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Bb7 a4
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Bb7 c3
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Be7
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Be7 Ne5
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 O-O Be7 a4
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 a4
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 a4 b4
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 a4 b4 O-O
d4 Nf6 Nf3 e6 g3 b5 Bg2 d5 a4 b4 c4
d4 Nf6 Nf3 e6 g3 b5 Bg5
d4 Nf6 Nf3 e6 g3 b5 Qd3
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 a4
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 e4
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 e4 Bb7
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 e4 Bb7 Nbd2
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 e4 Bb7 e5
d4 Nf6 Nf3 e6 g3 b5 Qd3 a6 e4 d6
d4 Nf6 Nf3 e6 g3 b5 Qd3 b4
d4 Nf6 Nf3 e6 g3 b5 Qd3 b4 Bg2
d4 Nf6 Nf3 e6 g3 b5 Qd3 b4 a3
d4 Nf6 Nf3 e6 g3 b5 a4
d4 Nf6 Nf3 e6 g3 b5 e3
d4 Nf6 Nf3 e6 g3 b6
d4 Nf6 Nf3 e6 g3 b6 Bg2
d4 Nf6 Nf3 e6 g3 b6 c4
d4 Nf6 Nf3 e6 g3 c5
d4 Nf6 Nf3 e6 g3 c5 Bg2
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O cxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O cxd4 Nxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O d5
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O d5 b3
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 O-O d5 c4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 c4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 c4 cxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 c4 cxd4 Nxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 Nc6 c4 d5
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 a6
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 a6 O-O
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 a6 c4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 d5
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 d5 O-O
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 Nxd4 d5 c4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O Nc6
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O Nc6 Nxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O d5
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O d5 Nxd4
d4 Nf6 Nf3 e6 g3 c5 Bg2 cxd4 O-O d5 b3
d4 Nf6 Nf3 e6 g3 c5 c3
d4 Nf6 Nf3 e6 g3 c5 c4
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4 Qc7
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4 Qc7 Nc3
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4 Qc7 Nd2
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4 d5
d4 Nf6 Nf3 e6 g3 c5 c4 cxd4 Nxd4 d5 Bg2
d4 Nf6 Nf3 e6 g3 c5 c4 d5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 Nc6
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 Nc6 O-O
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 Nc6 cxd5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 cxd4
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 cxd4 O-O
d4 Nf6 Nf3 e6 g3 c5 c4 d5 Bg2 cxd4 cxd5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5 Nxd5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5 Nxd5 Bg2
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5 exd5
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5 exd5 Bg2
d4 Nf6 Nf3 e6 g3 c5 c4 d5 cxd5 exd5 Nc3
d4 Nf6 Nf3 e6 g3 d5
d4 Nf6 Nf3 e6 g3 d5 Bg2
d4 Nf6 Nf3 e6 g3 d5 c4
d4 Nf6 Nf3 g6
d4 Nf6 Nf3 g6 Bf4
d4 Nf6 Nf3 g6 Bf4 Bg7
d4 Nf6 Nf3 g6 Bf4 Bg7 Nbd2
d4 Nf6 Nf3 g6 Bf4 Bg7 Nc3
d4 Nf6 Nf3 g6 Bf4 Bg7 c3
d4 Nf6 Nf3 g6 Bf4 Bg7 e3
d4 Nf6 Nf3 g6 Bf4 Bg7 h3
d4 Nf6 Nf3 g6 Bf4 c5
d4 Nf6 Nf3 g6 Bf4 c5 c3
d4 Nf6 Nf3 g6 Bf4 c5 d5
d4 Nf6 Nf3 g6 Bf4 c5 dxc5
d4 Nf6 Nf3 g6 Bf4 c5 e3
d4 Nf6 Nf3 g6 Bf4 d6
d4 Nf6 Nf3 g6 Bf4 d6 Nbd2
d4 Nf6 Nf3 g6 Bf4 d6 Nc3
d4 Nf6 Nf3 g6 Bf4 d6 c3
d4 Nf6 Nf3 g6 Bf4 d6 e3
d4 Nf6 Nf3 g6 Bf4 d6 h3
d4 Nf6 Nf3 g6 Bg5
d4 Nf6 Nf3 g6 Bg5 Bg7
d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2
d4 Nf6 Nf3 g6 Bg5 Bg7 c3
d4 Nf6 Nf3 g6 Bg5 Bg7 e3
d4 Nf6 Nf3 g6 Bg5 Ne4
d4 Nf6 Nf3 g6 Bg5 Ne4 Bf4
d4 Nf6 Nf3 g6 Bg5 Ne4 Bh4
d4 Nf6 Nf3 g6 Bg5 Ne4 h4
d4 Nf6 Nf3 g6 Nc3
d4 Nf6 Nf3 g6 Nc3 Bg7
d4 Nf6 Nf3 g6 Nc3 Bg7 Bf4
d4 Nf6 Nf3 g6 Nc3 Bg7 e4
d4 Nf6 Nf3 g6 Nc3 c5
d4 Nf6 Nf3 g6 Nc3 c5 d5
d4 Nf6 Nf3 g6 Nc3 c5 dxc5
d4 Nf6 Nf3 g6 Nc3 c5 e4
d4 Nf6 Nf3 g6 Nc3 d5
d4 Nf6 Nf3 g6 Nc3 d5 Bf4
d4 Nf6 Nf3 g6 Nc3 d5 Bg5
d4 Nf6 Nf3 g6 Nc3 d6
d4 Nf6 Nf3 g6 Nc3 d6 Bf4
d4 Nf6 Nf3 g6 Nc3 d6 Bg5
d4 Nf6 Nf3 g6 Nc3 d6 e4
d4 Nf6 Nf3 g6 Nc3 d6 g3
d4 Nf6 Nf3 g6 Nc3 d6 h3
d4 Nf6 Nf3 g6 c4
d4 Nf6 Nf3 g6 c4 Bg7
d4 Nf6 Nf3 g6 c4 Bg7 Nc3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 c5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 c5 d5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 c5 e3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 d6
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 d6 Qd2
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O Bg5 d6 e3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 c6
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 c6 Bd3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 c6 Be2
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 d6
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 d6 Be2
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 d6 h3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 Qb3
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 Qb3 dxc4
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 Qb3 dxc4 Qxc4
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5 Nxd5
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5 Nxd5 Bd2
d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5 Nxd5 e4
d4 Nf6 Nf3 g6 c4 Bg7 e3
d4 Nf6 Nf3 g6 c4 Bg7 g3
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d5
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d5 O-O
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d5 cxd5
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d6
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d6 Nc3
d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d6 O-O
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 c6
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 c6 O-O
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 c6 cxd5
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 dxc4
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 dxc4 Na3
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 Bg2 dxc4 Qa4+
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 cxd5
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 cxd5 Nxd5
d4 Nf6 Nf3 g6 c4 Bg7 g3 d5 cxd5 Nxd5 Bg2
d4 Nf6 Nf3 g6 c4 c5
d4 Nf6 Nf3 g6 c4 c5 Nc3
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 O-O
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 O-O e4
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 O-O g3
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 d6
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 d6 e4
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 d5 d6 g3
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4 O-O
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4 O-O Be2
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4 O-O d5
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4 cxd4
d4 Nf6 Nf3 g6 c4 c5 Nc3 Bg7 e4 cxd4 Nxd4
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Bg7
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Bg7 e4
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Bg7 g3
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Nc6
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Nc6 e4
d4 Nf6 Nf3 g6 c4 c5 Nc3 cxd4 Nxd4 Nc6 g3
d4 Nf6 Nf3 g6 c4 c5 d5
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 O-O
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 O-O e4
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 O-O g3
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 d6
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 d6 e4
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 Nc3 d6 g3
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 b5
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 b5 Bg2
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 b5 cxb5
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 d6
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 d6 Bg2
d4 Nf6 Nf3 g6 c4 c5 d5 Bg7 g3 d6 Nc3
d4 Nf6 Nf3 g6 c4 c5 d5 b5
d4 Nf6 Nf3 g6 c4 c5 d5 b5 Qc2
d4 Nf6 Nf3 g6 c4 c5 d5 b5 Qc2 Bg7
d4 Nf6 Nf3 g6 c4 c5 d5 b5 Qc2 Bg7 e4
d4 Nf6 Nf3 g6 c4 c5 d5 b5 Qc2 bxc4
d4 Nf6 Nf3 g6 c4 c5 d5 b5 Qc2 bxc4 e4
d4 Nf6 Nf3 g6 c4 c5 d5 b5 cxb5
d4 Nf6 Nf3 g6 c4 c5 d5 b5 cxb5 a6
d4 Nf6 Nf3 g6 c4 c5 d5 b5 cxb5 a6 b6
d4 Nf6 Nf3 g6 c4 c5 d5 b5 cxb5 a6 bxa6
d4 Nf6 Nf3 g6 c4 c5 dxc5
d4 Nf6 Nf3 g6 c4 c5 e3
d4 Nf6 Nf3 g6 c4 c5 g3
d4 Nf6 Nf3 g6 g3
d4 Nf6 Nf3 g6 g3 Bg7
d4 Nf6 Nf3 g6 g3 Bg7 Bg2
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d5
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d5 Nbd2
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d5 c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 b3
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d5
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d5 O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d5 cxd5
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d6
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d6 Nc3
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d6 O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O O-O Nbd2
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O O-O c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O c6
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O c6 b3
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O c6 c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 c6
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 c6 O-O
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 c6 cxd5
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 dxc4
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 dxc4 Na3
d4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 c4 dxc4 Qa4+
d4 Nf6 Nf3 g6 g3 Bg7 c4
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d5
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d5 O-O
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d5 cxd5
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d6
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d6 Nc3
d4 Nf6 Nf3 g6 g3 Bg7 c4 O-O Bg2 d6 O-O
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 c6
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 c6 O-O
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 c6 cxd5
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 dxc4
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 dxc4 Na3
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 Bg2 dxc4 Qa4+
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 cxd5
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 cxd5 Nxd5
d4 Nf6 Nf3 g6 g3 Bg7 c4 d5 cxd5 Nxd5 Bg2
d4 Nf6 Nf3 g6 g3 c5
d4 Nf6 Nf3 g6 g3 c5 Bg2
d4 Nf6 Nf3 g6 g3 c5 c3
d4 Nf6 Nf3 g6 g3 c5 c4
d4 Nf6 Nf3 g6 g3 c5 d5
d4 Nf6 Nf3 g6 g3 c5 dxc5
d4 Nf6 Nf3 g6 g3 d5
d4 Nf6 Nf3 g6 g3 d5 Bg2
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O O-O
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O O-O Nbd2
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O O-O c4
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O c6
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O c6 b3
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 O-O c6 c4
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 c6
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 c6 O-O
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 c6 cxd5
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 dxc4
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 dxc4 Na3
d4 Nf6 Nf3 g6 g3 d5 Bg2 Bg7 c4 dxc4 Qa4+
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6 O-O
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6 O-O Bg7
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6 O-O Bg7 b3
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6 O-O Bg7 c4
d4 Nf6 Nf3 g6 g3 d5 Bg2 c6 c4
d4 Nf6 Nf3 g6 g3 d5 c4
d4 Nf6 Nf3 g6 g3 d5 c4 c6
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 Bg7
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 Bg7 O-O
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 Bg7 cxd5
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 dxc4
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 dxc4 O-O
d4 Nf6 Nf3 g6 g3 d5 c4 c6 Bg2 dxc4 a4
d4 Nf6 Nf3 g6 g3 d5 c4 c6 b3
d4 Nf6 Nf3 g6 g3 d5 c4 c6 b3 Bg7
d4 Nf6 Nf3 g6 g3 d5 c4 c6 b3 Bg7 Bb2
d4 Nf6 Nf3 g6 g3 d5 c4 c6 b3 Bg7 Bg2
d4 Nf6 Nf3 g6 g3 d5 c4 c6 b3 dxc4
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4 Bg2
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4 Bg2 Bg7
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4 Bg2 Bg7 Na3
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4 Bg2 Bg7 Qa4+
d4 Nf6 Nf3 g6 g3 d5 c4 dxc4 Na3
d4 Nf6 c4
d4 Nf6 c4 c5
d4 Nf6 c4 c5 Nf3
d4 Nf6 c4 c5 Nf3 cxd4
d4 Nf6 c4 c5 Nf3 cxd4 Nxd4
d4 Nf6 c4 c5 Nf3 e6
d4 Nf6 c4 c5 Nf3 e6 Nc3
d4 Nf6 c4 c5 Nf3 e6 d5
d4 Nf6 c4 c5 Nf3 e6 e3
d4 Nf6 c4 c5 Nf3 e6 g3
d4 Nf6 c4 c5 Nf3 g6
d4 Nf6 c4 c5 Nf3 g6 Nc3
d4 Nf6 c4 c5 Nf3 g6 d5
d4 Nf6 c4 c5 Nf3 g6 dxc5
d4 Nf6 c4 c5 Nf3 g6 e3
d4 Nf6 c4 c5 Nf3 g6 g3
d4 Nf6 c4 c5 d5
d4 Nf6 c4 c5 d5 b5
d4 Nf6 c4 c5 d5 b5 Nd2
d4 Nf6 c4 c5 d5 b5 Nf3
d4 Nf6 c4 c5 d5 b5 Qc2
d4 Nf6 c4 c5 d5 b5 a4
d4 Nf6 c4 c5 d5 b5 cxb5
d4 Nf6 c4 c5 d5 d6
d4 Nf6 c4 c5 d5 d6 Nc3
d4 Nf6 c4 c5 d5 e5
d4 Nf6 c4 c5 d5 e5 Nc3
d4 Nf6 c4 c5 d5 e6
d4 Nf6 c4 c5 d5 e6 Nc3
d4 Nf6 c4 c5 d5 e6 Nf3
d4 Nf6 c4 c5 d5 g6
d4 Nf6 c4 c5 d5 g6 Nc3
d4 Nf6 c4 c5 d5 g6 Nf3
d4 Nf6 c4 c5 e3
d4 Nf6 c4 c5 e3 b6
d4 Nf6 c4 c5 e3 cxd4
d4 Nf6 c4 c5 e3 cxd4 exd4
d4 Nf6 c4 c5 e3 e6
d4 Nf6 c4 c5 e3 e6 Nc3
d4 Nf6 c4 c5 e3 e6 Nf3
d4 Nf6 c4 c5 e3 e6 a3
d4 Nf6 c4 c5 e3 e6 d5
d4 Nf6 c4 c5 e3 g6
d4 Nf6 c4 c5 e3 g6 Nc3
d4 Nf6 c4 c5 e3 g6 Nf3
d4 Nf6 c4 c5 e3 g6 dxc5
d4 Nf6 c4 d6
d4 Nf6 c4 d6 Nc3
d4 Nf6 c4 d6 Nc3 Bf5
d4 Nf6 c4 d6 Nc3 Bf5 Bg5
d4 Nf6 c4 d6 Nc3 Bf5 Nf3
d4 Nf6 c4 d6 Nc3 Bf5 Qb3
d4 Nf6 c4 d6 Nc3 Bf5 f3
d4 Nf6 c4 d6 Nc3 Bf5 g3
d4 Nf6 c4 d6 Nc3 Nbd7
d4 Nf6 c4 d6 Nc3 Nbd7 Bg5
d4 Nf6 c4 d6 Nc3 Nbd7 Nf3
d4 Nf6 c4 d6 Nc3 Nbd7 e4
d4 Nf6 c4 d6 Nc3 Nbd7 g3
d4 Nf6 c4 d6 Nc3 c6
d4 Nf6 c4 d6 Nc3 c6 Bg5
d4 Nf6 c4 d6 Nc3 c6 Nf3
d4 Nf6 c4 d6 Nc3 c6 e4
d4 Nf6 c4 d6 Nc3 c6 g3
d4 Nf6 c4 d6 Nc3 e5
d4 Nf6 c4 d6 Nc3 e5 Nf3
d4 Nf6 c4 d6 Nc3 e5 d5
d4 Nf6 c4 d6 Nc3 e5 dxe5
d4 Nf6 c4 d6 Nc3 e5 e3
d4 Nf6 c4 d6 Nc3 e5 e4
d4 Nf6 c4 d6 Nc3 g6
d4 Nf6 c4 d6 Nc3 g6 Bg5
d4 Nf6 c4 d6 Nc3 g6 Nf3
d4 Nf6 c4 d6 Nc3 g6 e4
d4 Nf6 c4 d6 Nc3 g6 g3
d4 Nf6 c4 d6 Nf3
d4 Nf6 c4 d6 Nf3 Bf5
d4 Nf6 c4 d6 Nf3 Bf5 Nc3
d4 Nf6 c4 d6 Nf3 Bf5 Qb3
d4 Nf6 c4 d6 Nf3 Bf5 g3
d4 Nf6 c4 d6 Nf3 Bg4
d4 Nf6 c4 d6 Nf3 Bg4 Nbd2
d4 Nf6 c4 d6 Nf3 Bg4 Nc3
d4 Nf6 c4 d6 Nf3 Bg4 Qb3
d4 Nf6 c4 d6 Nf3 Bg4 e3
d4 Nf6 c4 d6 Nf3 Bg4 g3
d4 Nf6 c4 d6 Nf3 Nbd7
d4 Nf6 c4 d6 Nf3 Nbd7 Nc3
d4 Nf6 c4 d6 Nf3 Nbd7 g3
d4 Nf6 c4 d6 Nf3 c6
d4 Nf6 c4 d6 Nf3 c6 Nc3
d4 Nf6 c4 d6 Nf3 c6 g3
d4 Nf6 c4 d6 Nf3 g6
d4 Nf6 c4 d6 Nf3 g6 Nc3
d4 Nf6 c4 d6 Nf3 g6 g3
d4 Nf6 c4 d6 g3
d4 Nf6 c4 d6 g3 Nbd7
d4 Nf6 c4 d6 g3 Nbd7 Bg2
d4 Nf6 c4 d6 g3 Nbd7 Nc3
d4 Nf6 c4 d6 g3 Nbd7 Nf3
d4 Nf6 c4 d6 g3 c6
d4 Nf6 c4 d6 g3 e5
d4 Nf6 c4 d6 g3 g6
d4 Nf6 c4 d6 g3 g6 Bg2
d4 Nf6 c4 d6 g3 g6 Nc3
d4 Nf6 c4 d6 g3 g6 Nf3
d4 Nf6 c4 e6
d4 Nf6 c4 e6 Nc3
d4 Nf6 c4 e6 Nc3 Bb4
d4 Nf6 c4 e6 Nc3 Bb4 Bg5
d4 Nf6 c4 e6 Nc3 Bb4 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 d5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 d5 e5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 d6
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 d6 a3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 d6 e5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Be7
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Be7 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Be7 cxd5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 Qxd5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 Qxd5 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 Qxd5 e3
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5 Bf4
d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5 Bg5
d4 Nf6 c4 e6 Nc3 Bb4 e3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Ne2
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 a3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 Re8
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 Re8 a3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 d5
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 d5 a3
d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 d5 cxd5
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Ne2
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 O-O
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 O-O Ne2
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 O-O Nf3
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 b6
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 b6 a3
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 cxd4
d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 cxd4 exd4
d4 Nf6 c4 e6 Nc3 Bb4 f3
d4 Nf6 c4 e6 Nc3 c5
d4 Nf6 c4 e6 Nc3 c5 Nf3
d4 Nf6 c4 e6 Nc3 c5 d5
d4 Nf6 c4 e6 Nc3 c5 e3
d4 Nf6 c4 e6 Nc3 d5
d4 Nf6 c4 e6 Nc3 d5 Bg5
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 O-O
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 O-O Qc2
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 O-O e3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 h6
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 h6 Bh4
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 Nf3 h6 Bxf6
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 O-O
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 O-O Nf3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 O-O Rc1
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 h6
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 h6 Bh4
d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 h6 Bxf6
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 cxd5
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 cxd5 exd5
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 cxd5 exd5 e3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 Be7
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 Be7 Nf3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 Be7 cxd5
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 c6
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 c6 Nf3
d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 e3 c6 cxd5
d4 Nf6 c4 e6 Nc3 d5 Nf3
d4 Nf6 c4 e6 Nc3 d5 cxd5
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 Nf3
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 Nf3 Nxc3
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 Nf3 c5
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 Nf3 c5 e3
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 Nf3 c5 e4
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 e4
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 e4 Nxc3
d4 Nf6 c4 e6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 Be7
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 Be7 Qc2
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 Be7 e3
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6 Qc2
d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6 e3
d4 Nf6 c4 e6 Nf3
d4 Nf6 c4 e6 Nf3 Bb4+
d4 Nf6 c4 e6 Nf3 Bb4+ Bd2
d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2
d4 Nf6 c4 e6 Nf3 Bb4+ Nc3
d4 Nf6 c4 e6 Nf3 b6
d4 Nf6 c4 e6 Nf3 b6 Bf4
d4 Nf6 c4 e6 Nf3 b6 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 Bb7
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 Bb7 Nbd2
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 Bb7 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 c5
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 c5 d5
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 c5 e4
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 c5
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 c5 Bd3
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 c5 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 d5
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 d5 Nbd2
d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 e3 d5 b3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 Be7
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 Be7 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 Be7 e3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 c5
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 c5 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Bf4 c5 e3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 Bg5
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 g6
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 g6 Qc2
d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 g6 d5
d4 Nf6 c4 e6 Nf3 b6 e3
d4 Nf6 c4 e6 Nf3 b6 g3
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 Bb7
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 Bb7 Bg2
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 Bb7 Nc3
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 c5
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 c5 Bg2
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 c5 d5
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb7
d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb7 Bg2
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Bd2
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Nbd2
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 Nc3
d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O
d4 Nf6 c4 e6 Nf3 c5
d4 Nf6 c4 e6 Nf3 c5 Nc3
d4 Nf6 c4 e6 Nf3 c5 d5
d4 Nf6 c4 e6 Nf3 c5 e3
d4 Nf6 c4 e6 Nf3 c5 g3
d4 Nf6 c4 e6 Nf3 d5
d4 Nf6 c4 e6 Nf3 d5 Bg5
d4 Nf6 c4 e6 Nf3 d5 Nc3
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O a3
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 c6
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 c6 e3
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O Qc2
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4
d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bxf6
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 dxc4
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 dxc4 a4
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 dxc4 e4
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 h6
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 h6 Bh4
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 Bg5 h6 Bxf6
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 Nbd7
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 Nbd7 Bd3
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 Nbd7 Qc2
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 a6
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 a6 Qc2
d4 Nf6 c4 e6 Nf3 d5 Nc3 c6 e3 a6 b3
d4 Nf6 c4 e6 Nf3 d5 cxd5
d4 Nf6 c4 e6 Nf3 d5 e3
d4 Nf6 c4 e6 Nf3 d5 g3
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Bd6
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Bd6 Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Bd6 Nc3
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Be7
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Be7 Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Be7 Qc2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 O-O
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 O-O Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 O-O Qc2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 dxc4
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 dxc4 Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Nbd2 dxc4 Qc2
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Nc6
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Nc6 O-O
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Nc6 Qa4
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 a6
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 a6 Ne5
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 a6 O-O
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+ Nbd7
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+ Nbd7 Bg2
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+ Nbd7 Qxc4
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+ c6
d4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Qa4+ c6 Qxc4
d4 Nf6 c4 e6 g3
d4 Nf6 c4 e6 g3 Bb4+
d4 Nf6 c4 e6 g3 Bb4+ Bd2
d4 Nf6 c4 e6 g3 Bb4+ Nc3
d4 Nf6 c4 e6 g3 Bb4+ Nd2
d4 Nf6 c4 e6 g3 c5
d4 Nf6 c4 e6 g3 c5 Nf3
d4 Nf6 c4 e6 g3 c5 d5
d4 Nf6 c4 e6 g3 d5
d4 Nf6 c4 e6 g3 d5 Bg2
d4 Nf6 c4 e6 g3 d5 Nf3
d4 Nf6 c4 g6
d4 Nf6 c4 g6 Nc3
d4 Nf6 c4 g6 Nc3 Bg7
d4 Nf6 c4 g6 Nc3 Bg7 Nf3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 c5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 c5 d5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 c5 e3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 d6
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 d6 Qd2
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 d6 e3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 c6
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 c6 Bd3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 c6 Be2
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 d6
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 d6 Be2
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 d6 h3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 Qb3
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 Qb3 dxc4
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 Qb3 dxc4 Qxc4
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 cxd5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 cxd5 Nxd5
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 cxd5 Nxd5 Bd2
d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d5 cxd5 Nxd5 e4
d4 Nf6 c4 g6 Nc3 Bg7 e4
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 c6
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 c6 Nf3
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 c6 e5
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 d6
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 d6 Bg5
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be2 d6 Nf3
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 c6
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 c6 Bd3
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 c6 Be2
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 d6
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 d6 Be2
d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 d6 h3
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Nf3
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O h3
d4 Nf6 c4 g6 Nc3 Bg7 g3
d4 Nf6 c4 g6 Nc3 d5
d4 Nf6 c4 g6 Nc3 d5 Bf4
d4 Nf6 c4 g6 Nc3 d5 Bg5
d4 Nf6 c4 g6 Nc3 d5 Nf3
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 cxd5
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 cxd5 Nxd5
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 cxd5 Nxd5 Bd2
d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 cxd5 Nxd5 e4
d4 Nf6 c4 g6 Nc3 d5 cxd5
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Bg7
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Bg7 Nf3
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Bg7 e4
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Nb6
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Nb6 Bg5
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 Nb6 Nf3
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3
d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3
d4 Nf6 c4 g6 Nc3 d5 e3
d4 Nf6 c4 g6 Nf3
d4 Nf6 c4 g6 Nf3 Bg7
d4 Nf6 c4 g6 Nf3 Bg7 Nc3
d4 Nf6 c4 g6 Nf3 Bg7 e3
d4 Nf6 c4 g6 Nf3 Bg7 g3
d4 Nf6 c4 g6 Nf3 c5
d4 Nf6 c4 g6 Nf3 c5 Nc3
d4 Nf6 c4 g6 Nf3 c5 d5
d4 Nf6 c4 g6 Nf3 c5 dxc5
d4 Nf6 c4 g6 Nf3 c5 e3
d4 Nf6 c4 g6 Nf3 c5 g3
d4 Nf6 c4 g6 f3
d4 Nf6 c4 g6 f3 Bg7
d4 Nf6 c4 g6 f3 Bg7 e4
d4 Nf6 c4 g6 f3 Nc6
d4 Nf6 c4 g6 f3 Nc6 Nc3
d4 Nf6 c4 g6 f3 Nc6 d5
d4 Nf6 c4 g6 f3 Nc6 e4
d4 Nf6 c4 g6 f3 c5
d4 Nf6 c4 g6 f3 c5 d5
d4 Nf6 c4 g6 f3 c5 dxc5
d4 Nf6 c4 g6 f3 d5
d4 Nf6 c4 g6 f3 d5 cxd5
d4 Nf6 c4 g6 f3 e6
d4 Nf6 c4 g6 f3 e6 Nc3
d4 Nf6 c4 g6 f3 e6 e4
d4 Nf6 c4 g6 g3
d4 Nf6 c4 g6 g3 Bg7
d4 Nf6 c4 g6 g3 Bg7 Bg2
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 c5
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 c5 Nf3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 c5 d5
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 e3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d5
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d5 O-O
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d5 cxd5
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6 Nc3
d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 c6
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 c6 O-O
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 c6 cxd5
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 dxc4
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 dxc4 Na3
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 Nf3 dxc4 Qa4+
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5 Nf3
d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5 e4
d4 Nf6 c4 g6 g3 Bg7 Nf3
d4 Nf6 c4 g6 g3 c5
d4 Nf6 c4 g6 g3 c5 Nf3
d4 Nf6 c4 g6 g3 c5 d5
d4 Nf6 c4 g6 g3 c5 dxc5
d4 Nf6 c4 g6 g3 c6
d4 Nf6 c4 g6 g3 c6 Bg2
d4 Nf6 c4 g6 g3 c6 Bg2 d5
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 Bg7
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 Bg7 O-O
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 Bg7 cxd5
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 dxc4
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 dxc4 O-O
d4 Nf6 c4 g6 g3 c6 Bg2 d5 Nf3 dxc4 a4
d4 Nf6 c4 g6 g3 c6 Bg2 d5 cxd5
d4 Nf6 c4 g6 g3 c6 Bg2 d5 cxd5 cxd5
d4 Nf6 c4 g6 g3 c6 Bg2 d5 cxd5 cxd5 Nc3
d4 Nf6 c4 g6 g3 c6 Bg2 d5 cxd5 cxd5 Nf3
d4 Nf6 c4 g6 g3 c6 Nc3
d4 Nf6 c4 g6 g3 c6 Nf3
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 O-O
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 O-O Nc3
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 O-O O-O
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 d5
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 d5 O-O
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Bg2 d5 cxd5
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Nc3
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Nc3 O-O
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Nc3 d5
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Nc3 d5 Qb3
d4 Nf6 c4 g6 g3 c6 Nf3 Bg7 Nc3 d5 cxd5
d4 Nf6 c4 g6 g3 c6 Nf3 d5
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 Bg7
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 Bg7 O-O
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 Bg7 cxd5
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 dxc4
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 dxc4 O-O
d4 Nf6 c4 g6 g3 c6 Nf3 d5 Bg2 dxc4 a4
d4 Nf6 c4 g6 g3 c6 Nf3 d5 b3
d4 Nf6 c4 g6 g3 c6 Nf3 d5 b3 Bg7
d4 Nf6 c4 g6 g3 c6 Nf3 d5 b3 Bg7 Bb2
d4 Nf6 c4 g6 g3 c6 Nf3 d5 b3 Bg7 Bg2
d4 Nf6 c4 g6 g3 c6 Nf3 d5 b3 dxc4
d4 Nf6 c4 g6 g3 c6 d5
d4 Nf6 c4 g6 g3 d5
d4 Nf6 c4 g6 g3 d5 Bg2
d4 Nf6 c4 g6 g3 d5 Nf3
d4 Nf6 c4 g6 g3 d5 cxd5
d4 d5
d4 d5 Bf4
d4 d5 Bf4 Bf5
d4 d5 Bf4 Bf5 Nf3
d4 d5 Bf4 Bf5 c4
d4 d5 Bf4 Bf5 c4 Bxb1
d4 d5 Bf4 Bf5 c4 Nf6
d4 d5 Bf4 Bf5 c4 c6
d4 d5 Bf4 Bf5 c4 dxc4
d4 d5 Bf4 Bf5 c4 e6
d4 d5 Bf4 Bf5 e3
d4 d5 Bf4 Bf5 e3 Nf6
d4 d5 Bf4 Bf5 e3 c6
d4 d5 Bf4 Bf5 e3 e6
d4 d5 Bf4 Bf5 e3 e6 Bd3
d4 d5 Bf4 Bf5 e3 e6 Nc3
d4 d5 Bf4 Bf5 e3 e6 Nf3
d4 d5 Bf4 Bf5 e3 e6 c4
d4 d5 Bf4 Nf6
d4 d5 Bf4 Nf6 Nc3
d4 d5 Bf4 Nf6 Nc3 Bf5
d4 d5 Bf4 Nf6 Nc3 Bf5 Nb5
d4 d5 Bf4 Nf6 Nc3 Bf5 Nf3
d4 d5 Bf4 Nf6 Nc3 Bf5 e3
d4 d5 Bf4 Nf6 Nc3 Bf5 f3
d4 d5 Bf4 Nf6 Nc3 a6
d4 d5 Bf4 Nf6 Nc3 a6 Nf3
d4 d5 Bf4 Nf6 Nc3 a6 e3
d4 d5 Bf4 Nf6 Nc3 c5
d4 d5 Bf4 Nf6 Nc3 c5 e3
d4 d5 Bf4 Nf6 Nc3 c5 e4
d4 d5 Bf4 Nf6 Nc3 e6
d4 d5 Bf4 Nf6 Nc3 e6 Nb5
d4 d5 Bf4 Nf6 Nc3 e6 e3
d4 d5 Bf4 Nf6 Nc3 g6
d4 d5 Bf4 Nf6 Nc3 g6 Nb5
d4 d5 Bf4 Nf6 Nc3 g6 Nf3
d4 d5 Bf4 Nf6 Nc3 g6 Qd2
d4 d5 Bf4 Nf6 Nc3 g6 e3
d4 d5 Bf4 Nf6 Nc3 g6 h4
d4 d5 Bf4 Nf6 Nf3
d4 d5 Bf4 Nf6 Nf3 Bf5
d4 d5 Bf4 Nf6 Nf3 Bf5 Nbd2
d4 d5 Bf4 Nf6 Nf3 Bf5 Nh4
d4 d5 Bf4 Nf6 Nf3 Bf5 c3
d4 d5 Bf4 Nf6 Nf3 Bf5 c4
d4 d5 Bf4 Nf6 Nf3 Bf5 e3
d4 d5 Bf4 Nf6 Nf3 c5
d4 d5 Bf4 Nf6 Nf3 c5 c3
d4 d5 Bf4 Nf6 Nf3 c5 dxc5
d4 d5 Bf4 Nf6 Nf3 c5 e3
d4 d5 Bf4 Nf6 Nf3 c6
d4 d5 Bf4 Nf6 Nf3 c6 Nbd2
d4 d5 Bf4 Nf6 Nf3 c6 c3
d4 d5 Bf4 Nf6 Nf3 c6 e3
d4 d5 Bf4 Nf6 Nf3 c6 h3
d4 d5 Bf4 Nf6 Nf3 e6
d4 d5 Bf4 Nf6 Nf3 e6 Nbd2
d4 d5 Bf4 Nf6 Nf3 e6 c3
d4 d5 Bf4 Nf6 Nf3 e6 e3
d4 d5 Bf4 Nf6 Nf3 g6
d4 d5 Bf4 Nf6 Nf3 g6 Nc3
d4 d5 Bf4 Nf6 Nf3 g6 c3
d4 d5 Bf4 Nf6 Nf3 g6 c4
d4 d5 Bf4 Nf6 Nf3 g6 e3
d4 d5 Bf4 Nf6 Nf3 g6 h3
d4 d5 Bf4 Nf6 e3
d4 d5 Bf4 Nf6 e3 Bf5
d4 d5 Bf4 Nf6 e3 Bf5 Bd3
d4 d5 Bf4 Nf6 e3 Bf5 Nd2
d4 d5 Bf4 Nf6 e3 Bf5 Nf3
d4 d5 Bf4 Nf6 e3 Bf5 c3
d4 d5 Bf4 Nf6 e3 Bf5 c4
d4 d5 Bf4 Nf6 e3 c5
d4 d5 Bf4 Nf6 e3 c5 Nc3
d4 d5 Bf4 Nf6 e3 c5 Nd2
d4 d5 Bf4 Nf6 e3 c5 Nf3
d4 d5 Bf4 Nf6 e3 c5 c3
d4 d5 Bf4 Nf6 e3 c5 dxc5
d4 d5 Bf4 Nf6 e3 c6
d4 d5 Bf4 Nf6 e3 c6 Bd3
d4 d5 Bf4 Nf6 e3 c6 Nd2
d4 d5 Bf4 Nf6 e3 c6 Nf3
d4 d5 Bf4 Nf6 e3 c6 c3
d4 d5 Bf4 Nf6 e3 c6 c4
d4 d5 Bf4 Nf6 e3 e6
d4 d5 Bf4 Nf6 e3 e6 Bd3
d4 d5 Bf4 Nf6 e3 e6 Nd2
d4 d5 Bf4 Nf6 e3 e6 Nf3
d4 d5 Bf4 Nf6 e3 e6 c3
d4 d5 Bf4 Nf6 e3 e6 c4
d4 d5 Bf4 Nf6 e3 g6
d4 d5 Bf4 Nf6 e3 g6 Nc3
d4 d5 Bf4 Nf6 e3 g6 Nd2
d4 d5 Bf4 Nf6 e3 g6 Nf3
d4 d5 Bf4 Nf6 e3 g6 c4
d4 d5 Bf4 Nf6 e3 g6 h3
d4 d5 Bf4 c5
d4 d5 Bf4 c5 Nc3
d4 d5 Bf4 c5 Nc3 Nc6
d4 d5 Bf4 c5 Nc3 Nc6 e3
d4 d5 Bf4 c5 Nc3 Nc6 e4
d4 d5 Bf4 c5 Nc3 Nf6
d4 d5 Bf4 c5 Nc3 e6
d4 d5 Bf4 c5 c3
d4 d5 Bf4 c5 c3 Nc6
d4 d5 Bf4 c5 c3 Nc6 Nf3
d4 d5 Bf4 c5 c3 Nc6 e3
d4 d5 Bf4 c5 c3 Nf6
d4 d5 Bf4 c5 dxc5
d4 d5 Bf4 c5 dxc5 Nc6
d4 d5 Bf4 c5 dxc5 e6
d4 d5 Bf4 c5 e3
d4 d5 Bf4 c5 e3 Nc6
d4 d5 Bf4 c5 e3 Nc6 Nc3
d4 d5 Bf4 c5 e3 Nc6 Nf3
d4 d5 Bf4 c5 e3 Nc6 c3
d4 d5 Bf4 c5 e3 Nf6
d4 d5 Bf4 c5 e3 Nf6 Nc3
d4 d5 Bf4 c5 e3 Nf6 Nd2
d4 d5 Bf4 c5 e3 Nf6 Nf3
d4 d5 Bf4 c5 e3 Nf6 c3
d4 d5 Bf4 c5 e3 Nf6 dxc5
d4 d5 Bf4 c5 e3 cxd4
d4 d5 Bf4 c5 e3 cxd4 exd4
d4 d5 Bf4 c5 e3 e6
d4 d5 Bf4 c5 e4
d4 d5 Bf4 c5 e4 Nc6
d4 d5 Bf4 c5 e4 Nf6
d4 d5 Bf4 c5 e4 dxe4
d4 d5 Bf4 c5 e4 dxe4 d5
d4 d5 Bf4 c5 e4 e6
d4 d5 Bf4 c6
d4 d5 Bf4 c6 Nd2
d4 d5 Bf4 c6 Nf3
d4 d5 Bf4 c6 Nf3 Bf5
d4 d5 Bf4 c6 Nf3 Bf5 Nbd2
d4 d5 Bf4 c6 Nf3 Bf5 c3
d4 d5 Bf4 c6 Nf3 Bf5 c4
d4 d5 Bf4 c6 Nf3 Bf5 e3
d4 d5 Bf4 c6 Nf3 Bg4
d4 d5 Bf4 c6 Nf3 Bg4 Nbd2
d4 d5 Bf4 c6 Nf3 Bg4 Ne5
d4 d5 Bf4 c6 Nf3 Bg4 e3
d4 d5 Bf4 c6 Nf3 Nf6
d4 d5 Bf4 c6 Nf3 Nf6 Nbd2
d4 d5 Bf4 c6 Nf3 Nf6 c3
d4 d5 Bf4 c6 Nf3 Nf6 e3
d4 d5 Bf4 c6 Nf3 Nf6 h3
d4 d5 Bf4 c6 Nf3 Qb6
d4 d5 Bf4 c6 Nf3 Qb6 Nbd2
d4 d5 Bf4 c6 Nf3 Qb6 Qc1
d4 d5 Bf4 c6 Nf3 Qb6 b3
d4 d5 Bf4 c6 Nf3 e6
d4 d5 Bf4 c6 c3
d4 d5 Bf4 c6 c3 Bf5
d4 d5 Bf4 c6 c3 Bf5 Nd2
d4 d5 Bf4 c6 c3 Bf5 Qb3
d4 d5 Bf4 c6 c3 Bf5 e3
d4 d5 Bf4 c6 c3 Nf6
d4 d5 Bf4 c6 c3 g6
d4 d5 Bf4 c6 e3
d4 d5 Bf4 c6 e3 Bf5
d4 d5 Bf4 c6 e3 Bf5 Bd3
d4 d5 Bf4 c6 e3 Bf5 Nd2
d4 d5 Bf4 c6 e3 Bf5 Nf3
d4 d5 Bf4 c6 e3 Bf5 c4
d4 d5 Bf4 c6 e3 Nf6
d4 d5 Bf4 c6 e3 Nf6 Bd3
d4 d5 Bf4 c6 e3 Nf6 Nd2
d4 d5 Bf4 c6 e3 Nf6 Nf3
d4 d5 Bf4 c6 e3 Nf6 c3
d4 d5 Bf4 c6 e3 Nf6 c4
d4 d5 Bf4 c6 e3 Qb6
d4 d5 Bf4 c6 e3 Qb6 Bd3
d4 d5 Bf4 c6 e3 Qb6 Qc1
d4 d5 Bf4 c6 e3 Qb6 b3
d4 d5 Bf4 c6 e3 e6
d4 d5 Bf4 e6
d4 d5 Bf4 e6 Nc3
d4 d5 Bf4 e6 Nf3
d4 d5 Bf4 e6 Nf3 Bd6
d4 d5 Bf4 e6 Nf3 Bd6 Bg3
d4 d5 Bf4 e6 Nf3 Bd6 Bxd6
d4 d5 Bf4 e6 Nf3 Bd6 e3
d4 d5 Bf4 e6 Nf3 Nf6
d4 d5 Bf4 e6 Nf3 Nf6 Nbd2
d4 d5 Bf4 e6 Nf3 Nf6 c3
d4 d5 Bf4 e6 Nf3 Nf6 e3
d4 d5 Bf4 e6 Nf3 c5
d4 d5 Bf4 e6 Nf3 c5 c3
d4 d5 Bf4 e6 Nf3 c5 e3
d4 d5 Bf4 e6 Nf3 c6
d4 d5 Bf4 e6 Nf3 f5
d4 d5 Bf4 e6 c3
d4 d5 Bf4 e6 e3
d4 d5 Bf4 e6 e3 Bd6
d4 d5 Bf4 e6 e3 Bd6 Bg3
d4 d5 Bf4 e6 e3 Bd6 Bxd6
d4 d5 Bf4 e6 e3 Bd6 Nf3
d4 d5 Bf4 e6 e3 Bd6 Qg4
d4 d5 Bf4 e6 e3 Bd6 c3
d4 d5 Bf4 e6 e3 Nf6
d4 d5 Bf4 e6 e3 Nf6 Bd3
d4 d5 Bf4 e6 e3 Nf6 Nd2
d4 d5 Bf4 e6 e3 Nf6 Nf3
d4 d5 Bf4 e6 e3 Nf6 c3
d4 d5 Bf4 e6 e3 Nf6 c4
d4 d5 Bf4 e6 e3 c5
d4 d5 Bf4 e6 e3 c5 Nc3
d4 d5 Bf4 e6 e3 c5 Nd2
d4 d5 Bf4 e6 e3 c5 Nf3
d4 d5 Bf4 e6 e3 c5 c3
d4 d5 Bf4 e6 e3 f5
d4 d5 Bg5
d4 d5 Bg5 Nf6
d4 d5 Bg5 Nf6 Bxf6
d4 d5 Bg5 Nf6 Bxf6 exf6
d4 d5 Bg5 Nf6 Bxf6 exf6 e3
d4 d5 Bg5 Nf6 Bxf6 exf6 g3
d4 d5 Bg5 Nf6 Bxf6 gxf6
d4 d5 Bg5 Nf6 Bxf6 gxf6 Nc3
d4 d5 Bg5 Nf6 Bxf6 gxf6 Nf3
d4 d5 Bg5 Nf6 Bxf6 gxf6 c4
d4 d5 Bg5 Nf6 Bxf6 gxf6 e3
d4 d5 Bg5 Nf6 Bxf6 gxf6 g3
d4 d5 Bg5 Nf6 Nc3
d4 d5 Bg5 Nf6 Nc3 Bf5
d4 d5 Bg5 Nf6 Nc3 Bf5 Bxf6
d4 d5 Bg5 Nf6 Nc3 Bf5 Nf3
d4 d5 Bg5 Nf6 Nc3 Bf5 e3
d4 d5 Bg5 Nf6 Nc3 Bf5 f3
d4 d5 Bg5 Nf6 Nc3 Nbd7
d4 d5 Bg5 Nf6 Nc3 Nbd7 Nf3
d4 d5 Bg5 Nf6 Nc3 Nbd7 Qd2
d4 d5 Bg5 Nf6 Nc3 Nbd7 Qd3
d4 d5 Bg5 Nf6 Nc3 Nbd7 e3
d4 d5 Bg5 Nf6 Nc3 Nbd7 f3
d4 d5 Bg5 Nf6 Nc3 c5
d4 d5 Bg5 Nf6 Nc3 c5 Bxf6
d4 d5 Bg5 Nf6 Nc3 c5 Nf3
d4 d5 Bg5 Nf6 Nc3 c5 dxc5
d4 d5 Bg5 Nf6 Nc3 c5 e3
d4 d5 Bg5 Nf6 Nc3 c5 e4
d4 d5 Bg5 Nf6 Nc3 c6
d4 d5 Bg5 Nf6 Nc3 c6 Bxf6
d4 d5 Bg5 Nf6 Nc3 c6 Nf3
d4 d5 Bg5 Nf6 Nc3 c6 Qd2
d4 d5 Bg5 Nf6 Nc3 c6 Qd3
d4 d5 Bg5 Nf6 Nc3 c6 e3
d4 d5 Bg5 Nf6 Nc3 e6
d4 d5 Bg5 Nf6 Nc3 e6 Nf3
d4 d5 Bg5 Nf6 Nc3 e6 e3
d4 d5 Bg5 Nf6 Nc3 e6 e4
d4 d5 Bg5 Nf6 Nd2
d4 d5 Bg5 Nf6 Nd2 Bf5
d4 d5 Bg5 Nf6 Nd2 Bf5 Bxf6
d4 d5 Bg5 Nf6 Nd2 Bf5 Ngf3
d4 d5 Bg5 Nf6 Nd2 Bf5 c4
d4 d5 Bg5 Nf6 Nd2 Bf5 e3
d4 d5 Bg5 Nf6 Nd2 Nbd7
d4 d5 Bg5 Nf6 Nd2 Nbd7 Ngf3
d4 d5 Bg5 Nf6 Nd2 Nbd7 c4
d4 d5 Bg5 Nf6 Nd2 Nbd7 e3
d4 d5 Bg5 Nf6 Nd2 c5
d4 d5 Bg5 Nf6 Nd2 c5 Bxf6
d4 d5 Bg5 Nf6 Nd2 c5 dxc5
d4 d5 Bg5 Nf6 Nd2 c5 e3
d4 d5 Bg5 Nf6 Nd2 c6
d4 d5 Bg5 Nf6 Nd2 c6 Bxf6
d4 d5 Bg5 Nf6 Nd2 c6 Ngf3
d4 d5 Bg5 Nf6 Nd2 c6 c3
d4 d5 Bg5 Nf6 Nd2 c6 e3
d4 d5 Bg5 Nf6 Nd2 e6
d4 d5 Bg5 Nf6 Nd2 e6 Ngf3
d4 d5 Bg5 Nf6 Nd2 e6 c3
d4 d5 Bg5 Nf6 Nd2 e6 e3
d4 d5 Bg5 Nf6 Nd2 e6 e4
d4 d5 Bg5 Nf6 Nf3
d4 d5 Bg5 Nf6 Nf3 Nbd7
d4 d5 Bg5 Nf6 Nf3 Nbd7 Nbd2
d4 d5 Bg5 Nf6 Nf3 Nbd7 c4
d4 d5 Bg5 Nf6 Nf3 Nbd7 e3
d4 d5 Bg5 Nf6 Nf3 Ne4
d4 d5 Bg5 Nf6 Nf3 Ne4 Be3
d4 d5 Bg5 Nf6 Nf3 Ne4 Bf4
d4 d5 Bg5 Nf6 Nf3 Ne4 Bh4
d4 d5 Bg5 Nf6 Nf3 Ne4 h4
d4 d5 Bg5 Nf6 Nf3 c5
d4 d5 Bg5 Nf6 Nf3 c5 Bxf6
d4 d5 Bg5 Nf6 Nf3 c5 c3
d4 d5 Bg5 Nf6 Nf3 c5 dxc5
d4 d5 Bg5 Nf6 Nf3 c5 e3
d4 d5 Bg5 Nf6 Nf3 c6
d4 d5 Bg5 Nf6 Nf3 c6 Bxf6
d4 d5 Bg5 Nf6 Nf3 c6 Nbd2
d4 d5 Bg5 Nf6 Nf3 c6 c3
d4 d5 Bg5 Nf6 Nf3 c6 e3
d4 d5 Bg5 Nf6 Nf3 e6
d4 d5 Bg5 Nf6 Nf3 e6 Nbd2
d4 d5 Bg5 Nf6 Nf3 e6 c3
d4 d5 Bg5 Nf6 Nf3 e6 c4
d4 d5 Bg5 Nf6 Nf3 e6 e3
d4 d5 Bg5 Nf6 e3
d4 d5 Bg5 Nf6 e3 Nbd7
d4 d5 Bg5 Nf6 e3 Nbd7 Bd3
d4 d5 Bg5 Nf6 e3 Nbd7 Nd2
d4 d5 Bg5 Nf6 e3 Nbd7 Nf3
d4 d5 Bg5 Nf6 e3 Nbd7 c3
d4 d5 Bg5 Nf6 e3 Nbd7 c4
d4 d5 Bg5 Nf6 e3 Ne4
d4 d5 Bg5 Nf6 e3 Ne4 Bf4
d4 d5 Bg5 Nf6 e3 Ne4 Bh4
d4 d5 Bg5 Nf6 e3 Ne4 h4
d4 d5 Bg5 Nf6 e3 c5
d4 d5 Bg5 Nf6 e3 c5 Bxf6
d4 d5 Bg5 Nf6 e3 c5 Nc3
d4 d5 Bg5 Nf6 e3 c5 Nd2
d4 d5 Bg5 Nf6 e3 c5 Nf3
d4 d5 Bg5 Nf6 e3 c5 c3
d4 d5 Bg5 Nf6 e3 c6
d4 d5 Bg5 Nf6 e3 c6 Bd3
d4 d5 Bg5 Nf6 e3 c6 Bxf6
d4 d5 Bg5 Nf6 e3 c6 Nd2
d4 d5 Bg5 Nf6 e3 c6 Nf3
d4 d5 Bg5 Nf6 e3 c6 c3
d4 d5 Bg5 Nf6 e3 e6
d4 d5 Bg5 Nf6 e3 e6 Bd3
d4 d5 Bg5 Nf6 e3 e6 Nd2
d4 d5 Bg5 Nf6 e3 e6 Nf3
d4 d5 Bg5 Nf6 e3 e6 c3
d4 d5 Bg5 Nf6 e3 e6 c4
d4 d5 Bg5 c5
d4 d5 Bg5 c5 Nc3
d4 d5 Bg5 c5 c3
d4 d5 Bg5 c5 dxc5
d4 d5 Bg5 c5 dxc5 Nc6
d4 d5 Bg5 c5 dxc5 Nf6
d4 d5 Bg5 c5 dxc5 Qa5+
d4 d5 Bg5 c5 dxc5 f6
d4 d5 Bg5 c5 dxc5 h6
d4 d5 Bg5 c5 e3
d4 d5 Bg5 c5 e4
d4 d5 Bg5 c6
d4 d5 Bg5 c6 Nc3
d4 d5 Bg5 c6 Nc3 Bf5
d4 d5 Bg5 c6 Nc3 Nd7
d4 d5 Bg5 c6 Nc3 Nf6
d4 d5 Bg5 c6 Nc3 Qb6
d4 d5 Bg5 c6 Nc3 h6
d4 d5 Bg5 c6 Nc3 h6 Bh4
d4 d5 Bg5 c6 Nd2
d4 d5 Bg5 c6 Nf3
d4 d5 Bg5 c6 Nf3 Bf5
d4 d5 Bg5 c6 Nf3 Bf5 Nbd2
d4 d5 Bg5 c6 Nf3 Bf5 c3
d4 d5 Bg5 c6 Nf3 Bf5 c4
d4 d5 Bg5 c6 Nf3 Bf5 e3
d4 d5 Bg5 c6 Nf3 Nd7
d4 d5 Bg5 c6 Nf3 Nf6
d4 d5 Bg5 c6 Nf3 Qb6
d4 d5 Bg5 c6 Nf3 Qb6 Nbd2
d4 d5 Bg5 c6 Nf3 Qb6 Qc1
d4 d5 Bg5 c6 Nf3 Qb6 b3
d4 d5 Bg5 c6 Nf3 Qb6 e3
d4 d5 Bg5 c6 Nf3 h6
d4 d5 Bg5 c6 Nf3 h6 Bf4
d4 d5 Bg5 c6 Nf3 h6 Bh4
d4 d5 Bg5 c6 c3
d4 d5 Bg5 c6 c3 Bf5
d4 d5 Bg5 c6 c3 Bf5 Nd2
d4 d5 Bg5 c6 c3 Bf5 Nf3
d4 d5 Bg5 c6 c3 Bf5 Qb3
d4 d5 Bg5 c6 c3 Bf5 e3
d4 d5 Bg5 c6 c3 Nd7
d4 d5 Bg5 c6 c3 Nf6
d4 d5 Bg5 c6 c3 Qb6
d4 d5 Bg5 c6 c3 h6
d4 d5 Bg5 c6 e3
d4 d5 Bg5 c6 e3 Bf5
d4 d5 Bg5 c6 e3 Bf5 Bd3
d4 d5 Bg5 c6 e3 Bf5 Nd2
d4 d5 Bg5 c6 e3 Bf5 Nf3
d4 d5 Bg5 c6 e3 Bf5 c4
d4 d5 Bg5 c6 e3 Nd7
d4 d5 Bg5 c6 e3 Nf6
d4 d5 Bg5 c6 e3 Qb6
d4 d5 Bg5 c6 e3 Qb6 Bd3
d4 d5 Bg5 c6 e3 Qb6 Qc1
d4 d5 Bg5 c6 e3 Qb6 b3
d4 d5 Bg5 c6 e3 h6
d4 d5 Bg5 c6 e3 h6 Bf4
d4 d5 Bg5 c6 e3 h6 Bh4
d4 d5 Bg5 f6
d4 d5 Bg5 f6 Bc1
d4 d5 Bg5 f6 Bd2
d4 d5 Bg5 f6 Bd2 Nc6
d4 d5 Bg5 f6 Bd2 Nc6 Nf3
d4 d5 Bg5 f6 Bd2 Nc6 c4
d4 d5 Bg5 f6 Bd2 Nc6 e3
d4 d5 Bg5 f6 Bd2 c5
d4 d5 Bg5 f6 Bd2 e5
d4 d5 Bg5 f6 Bd2 e6
d4 d5 Bg5 f6 Bf4
d4 d5 Bg5 f6 Bf4 Nc6
d4 d5 Bg5 f6 Bf4 Nc6 Nf3
d4 d5 Bg5 f6 Bf4 Nc6 e3
d4 d5 Bg5 f6 Bf4 c5
d4 d5 Bg5 f6 Bf4 c5 Bxb8
d4 d5 Bg5 f6 Bf4 c5 c3
d4 d5 Bg5 f6 Bf4 c5 e3
d4 d5 Bg5 f6 Bf4 c5 e4
d4 d5 Bg5 f6 Bh4
d4 d5 Bg5 f6 Bh4 Nc6
d4 d5 Bg5 f6 Bh4 Nh6
d4 d5 Bg5 f6 Bh4 Nh6 Nc3
d4 d5 Bg5 f6 Bh4 Nh6 c4
d4 d5 Bg5 f6 Bh4 Nh6 e3
d4 d5 Bg5 f6 Bh4 Nh6 f3
d4 d5 Bg5 f6 Bh4 c5
d4 d5 Bg5 h6
d4 d5 Bg5 h6 Bf4
d4 d5 Bg5 h6 Bf4 Nf6
d4 d5 Bg5 h6 Bf4 c5
d4 d5 Bg5 h6 Bh4
d4 d5 Bg5 h6 Bh4 Bf5
d4 d5 Bg5 h6 Bh4 Bf5 e3
d4 d5 Bg5 h6 Bh4 Nd7
d4 d5 Bg5 h6 Bh4 Nf6
d4 d5 Bg5 h6 Bh4 c5
d4 d5 Bg5 h6 Bh4 c5 Nc3
d4 d5 Bg5 h6 Bh4 c5 c3
d4 d5 Bg5 h6 Bh4 c5 dxc5
d4 d5 Bg5 h6 Bh4 c5 e3
d4 d5 Bg5 h6 Bh4 c5 e4
d4 d5 Bg5 h6 Bh4 c6
d4 d5 Bg5 h6 Bh4 c6 Nc3
d4 d5 Bg5 h6 Bh4 c6 Nd2
d4 d5 Bg5 h6 Bh4 c6 Nf3
d4 d5 Bg5 h6 Bh4 c6 c3
d4 d5 Bg5 h6 Bh4 c6 e3
d4 d5 Nc3
d4 d5 Nc3 Bf5
d4 d5 Nc3 Bf5 Bf4
d4 d5 Nc3 Bf5 Bf4 Nf6
d4 d5 Nc3 Bf5 Bf4 c6
d4 d5 Nc3 Bf5 Bf4 e6
d4 d5 Nc3 Bf5 Bf4 e6 e3
d4 d5 Nc3 Bf5 Bf4 e6 f3
d4 d5 Nc3 Bf5 Bg5
d4 d5 Nc3 Bf5 Bg5 Nc6
d4 d5 Nc3 Bf5 Bg5 Nf6
d4 d5 Nc3 Bf5 Bg5 c6
d4 d5 Nc3 Bf5 Bg5 c6 Nf3
d4 d5 Nc3 Bf5 Bg5 c6 Qd2
d4 d5 Nc3 Bf5 Bg5 c6 e3
d4 d5 Nc3 Bf5 Bg5 c6 f3
d4 d5 Nc3 Bf5 Bg5 f6
d4 d5 Nc3 Bf5 Bg5 h6
d4 d5 Nc3 Bf5 Bg5 h6 Bh4
d4 d5 Nc3 Bf5 Nf3
d4 d5 Nc3 Bf5 f3
d4 d5 Nc3 Bf5 f3 Bg6
d4 d5 Nc3 Bf5 f3 Nf6
d4 d5 Nc3 Bf5 f3 Nf6 Bg5
d4 d5 Nc3 Bf5 f3 Nf6 e4
d4 d5 Nc3 Bf5 f3 Nf6 g4
d4 d5 Nc3 Bf5 f3 c6
d4 d5 Nc3 Bf5 f3 e6
d4 d5 Nc3 Bf5 f3 e6 Bf4
d4 d5 Nc3 Bf5 f3 e6 e4
d4 d5 Nc3 Bf5 g3
d4 d5 Nc3 Nf6
d4 d5 Nc3 Nf6 Bf4
d4 d5 Nc3 Nf6 Bf4 Bf5
d4 d5 Nc3 Nf6 Bf4 Bf5 Nb5
d4 d5 Nc3 Nf6 Bf4 Bf5 Nf3
d4 d5 Nc3 Nf6 Bf4 Bf5 e3
d4 d5 Nc3 Nf6 Bf4 Bf5 f3
d4 d5 Nc3 Nf6 Bf4 a6
d4 d5 Nc3 Nf6 Bf4 a6 Nf3
d4 d5 Nc3 Nf6 Bf4 a6 e3
d4 d5 Nc3 Nf6 Bf4 c5
d4 d5 Nc3 Nf6 Bf4 c5 e3
d4 d5 Nc3 Nf6 Bf4 c5 e4
d4 d5 Nc3 Nf6 Bf4 e6
d4 d5 Nc3 Nf6 Bf4 e6 Nb5
d4 d5 Nc3 Nf6 Bf4 e6 e3
d4 d5 Nc3 Nf6 Bf4 g6
d4 d5 Nc3 Nf6 Bf4 g6 Nb5
d4 d5 Nc3 Nf6 Bf4 g6 Nf3
d4 d5 Nc3 Nf6 Bf4 g6 Qd2
d4 d5 Nc3 Nf6 Bf4 g6 e3
d4 d5 Nc3 Nf6 Bf4 g6 h4
d4 d5 Nc3 Nf6 Bg5
d4 d5 Nc3 Nf6 Bg5 Bf5
d4 d5 Nc3 Nf6 Bg5 Bf5 Bxf6
d4 d5 Nc3 Nf6 Bg5 Bf5 Nf3
d4 d5 Nc3 Nf6 Bg5 Bf5 e3
d4 d5 Nc3 Nf6 Bg5 Bf5 f3
d4 d5 Nc3 Nf6 Bg5 Nbd7
d4 d5 Nc3 Nf6 Bg5 Nbd7 Nf3
d4 d5 Nc3 Nf6 Bg5 Nbd7 Qd2
d4 d5 Nc3 Nf6 Bg5 Nbd7 Qd3
d4 d5 Nc3 Nf6 Bg5 Nbd7 e3
d4 d5 Nc3 Nf6 Bg5 Nbd7 f3
d4 d5 Nc3 Nf6 Bg5 c5
d4 d5 Nc3 Nf6 Bg5 c5 Bxf6
d4 d5 Nc3 Nf6 Bg5 c5 Nf3
d4 d5 Nc3 Nf6 Bg5 c5 dxc5
d4 d5 Nc3 Nf6 Bg5 c5 e3
d4 d5 Nc3 Nf6 Bg5 c5 e4
d4 d5 Nc3 Nf6 Bg5 c6
d4 d5 Nc3 Nf6 Bg5 c6 Bxf6
d4 d5 Nc3 Nf6 Bg5 c6 Nf3
d4 d5 Nc3 Nf6 Bg5 c6 Qd2
d4 d5 Nc3 Nf6 Bg5 c6 Qd3
d4 d5 Nc3 Nf6 Bg5 c6 e3
d4 d5 Nc3 Nf6 Bg5 e6
d4 d5 Nc3 Nf6 Bg5 e6 Nf3
d4 d5 Nc3 Nf6 Bg5 e6 e3
d4 d5 Nc3 Nf6 Bg5 e6 e4
d4 d5 Nc3 Nf6 Nf3
d4 d5 Nc3 Nf6 Nf3 Bf5
d4 d5 Nc3 Nf6 Nf3 Bf5 Bf4
d4 d5 Nc3 Nf6 Nf3 Bf5 Bg5
d4 d5 Nc3 Nf6 Nf3 Bf5 Nh4
d4 d5 Nc3 Nf6 Nf3 Bf5 e3
d4 d5 Nc3 Nf6 Nf3 Bf5 g3
d4 d5 Nc3 Nf6 Nf3 c5
d4 d5 Nc3 Nf6 Nf3 c5 Bf4
d4 d5 Nc3 Nf6 Nf3 c5 Bg5
d4 d5 Nc3 Nf6 Nf3 c5 dxc5
d4 d5 Nc3 Nf6 Nf3 c5 e3
d4 d5 Nc3 Nf6 Nf3 c6
d4 d5 Nc3 Nf6 Nf3 e6
d4 d5 Nc3 Nf6 Nf3 e6 Bf4
d4 d5 Nc3 Nf6 Nf3 e6 Bg5
d4 d5 Nc3 Nf6 Nf3 e6 g3
d4 d5 Nc3 Nf6 Nf3 g6
d4 d5 Nc3 Nf6 Nf3 g6 Bf4
d4 d5 Nc3 Nf6 Nf3 g6 Bg5
d4 d5 Nc3 Nf6 e4
d4 d5 Nc3 Nf6 e4 Nxe4
d4 d5 Nc3 Nf6 e4 Nxe4 Nxe4
d4 d5 Nc3 Nf6 e4 dxe4
d4 d5 Nc3 Nf6 e4 dxe4 Bg5
d4 d5 Nc3 Nf6 e4 dxe4 f3
d4 d5 Nc3 Nf6 e4 e6
d4 d5 Nc3 c5
d4 d5 Nc3 c5 Bf4
d4 d5 Nc3 c5 Nf3
d4 d5 Nc3 c5 dxc5
d4 d5 Nc3 c5 e4
d4 d5 Nc3 c5 e4 dxe4
d4 d5 Nc3 c5 e4 dxe4 Bb5+
d4 d5 Nc3 c5 e4 dxe4 Nxe4
d4 d5 Nc3 c5 e4 dxe4 d5
d4 d5 Nc3 c6
d4 d5 Nc3 c6 Bf4
d4 d5 Nc3 c6 Bf4 Bf5
d4 d5 Nc3 c6 Bf4 Nf6
d4 d5 Nc3 c6 Bf4 Nf6 Nf3
d4 d5 Nc3 c6 Bf4 Nf6 Qd2
d4 d5 Nc3 c6 Bf4 Nf6 Qd3
d4 d5 Nc3 c6 Bf4 Nf6 e3
d4 d5 Nc3 c6 Bf4 Nf6 f3
d4 d5 Nc3 c6 Bf4 Qb6
d4 d5 Nc3 c6 Bg5
d4 d5 Nc3 c6 Bg5 Bf5
d4 d5 Nc3 c6 Bg5 Nd7
d4 d5 Nc3 c6 Bg5 Nf6
d4 d5 Nc3 c6 Bg5 Qb6
d4 d5 Nc3 c6 Bg5 h6
d4 d5 Nc3 c6 Bg5 h6 Bh4
d4 d5 Nc3 c6 Nf3
d4 d5 Nc3 c6 e4
d4 d5 Nc3 c6 e4 dxe4
d4 d5 Nc3 c6 e4 dxe4 Nxe4
d4 d5 Nc3 c6 e4 g6
d4 d5 Nc3 c6 e4 g6 Be3
d4 d5 Nc3 c6 e4 g6 Nf3
d4 d5 Nc3 c6 e4 g6 e5
d4 d5 Nc3 c6 e4 g6 f3
d4 d5 Nc3 c6 e4 g6 h3
d4 d5 Nc3 c6 f3
d4 d5 Nc3 e6
d4 d5 Nc3 e6 Bf4
d4 d5 Nc3 e6 Bf4 Bb4
d4 d5 Nc3 e6 Bf4 Bd6
d4 d5 Nc3 e6 Bf4 Bd6 Bxd6
d4 d5 Nc3 e6 Bf4 Bd6 Qd2
d4 d5 Nc3 e6 Bf4 Bd6 e3
d4 d5 Nc3 e6 Bf4 Nf6
d4 d5 Nc3 e6 Bf4 Nf6 Nb5
d4 d5 Nc3 e6 Bf4 Nf6 e3
d4 d5 Nc3 e6 Bf4 a6
d4 d5 Nc3 e6 Bf4 c5
d4 d5 Nc3 e6 Nf3
d4 d5 Nc3 e6 Nf3 Bb4
d4 d5 Nc3 e6 Nf3 Nf6
d4 d5 Nc3 e6 Nf3 Nf6 Bf4
d4 d5 Nc3 e6 Nf3 Nf6 Bg5
d4 d5 Nc3 e6 Nf3 Nf6 g3
d4 d5 Nc3 e6 Nf3 c5
d4 d5 Nc3 e6 Nf3 f5
d4 d5 Nc3 e6 e4
d4 d5 Nc3 e6 e4 Bb4
d4 d5 Nc3 e6 e4 Bb4 Bd3
d4 d5 Nc3 e6 e4 Bb4 Ne2
d4 d5 Nc3 e6 e4 Bb4 a3
d4 d5 Nc3 e6 e4 Bb4 e5
d4 d5 Nc3 e6 e4 Bb4 exd5
d4 d5 Nc3 e6 e4 Nc6
d4 d5 Nc3 e6 e4 Nc6 Bb5
d4 d5 Nc3 e6 e4 Nc6 Be3
d4 d5 Nc3 e6 e4 Nc6 Nf3
d4 d5 Nc3 e6 e4 Nc6 e5
d4 d5 Nc3 e6 e4 Nc6 exd5
d4 d5 Nc3 e6 e4 Nf6
d4 d5 Nc3 e6 e4 Nf6 Bg5
d4 d5 Nc3 e6 e4 Nf6 e5
d4 d5 Nc3 e6 e4 Nf6 exd5
d4 d5 Nc3 e6 e4 dxe4
d4 d5 Nc3 e6 e4 dxe4 Nxe4
d4 d5 Nf3
d4 d5 Nf3 Nc6
d4 d5 Nf3 Nc6 Bf4
d4 d5 Nf3 Nc6 Bf4 Bf5
d4 d5 Nf3 Nc6 Bf4 Bf5 a3
d4 d5 Nf3 Nc6 Bf4 Bf5 c3
d4 d5 Nf3 Nc6 Bf4 Bf5 c4
d4 d5 Nf3 Nc6 Bf4 Bf5 e3
d4 d5 Nf3 Nc6 Bf4 Bg4
d4 d5 Nf3 Nc6 Bf4 Bg4 Nbd2
d4 d5 Nf3 Nc6 Bf4 Bg4 c3
d4 d5 Nf3 Nc6 Bf4 Bg4 e3
d4 d5 Nf3 Nc6 Bf4 Bg4 h3
d4 d5 Nf3 Nc6 Bf4 Nf6
d4 d5 Nf3 Nc6 Bf4 Nf6 e3
d4 d5 Nf3 Nc6 Bf4 Nf6 h3
d4 d5 Nf3 Nc6 Bf4 e6
d4 d5 Nf3 Nc6 Bg5
d4 d5 Nf3 Nc6 Bg5 Bg4
d4 d5 Nf3 Nc6 Bg5 Bg4 Nbd2
d4 d5 Nf3 Nc6 Bg5 Bg4 e3
d4 d5 Nf3 Nc6 Bg5 Nf6
d4 d5 Nf3 Nc6 Bg5 f6
d4 d5 Nf3 Nc6 Bg5 h6
d4 d5 Nf3 Nc6 c4
d4 d5 Nf3 Nc6 c4 Bg4
d4 d5 Nf3 Nc6 c4 Bg4 Nc3
d4 d5 Nf3 Nc6 c4 Bg4 Qa4
d4 d5 Nf3 Nc6 c4 Bg4 cxd5
d4 d5 Nf3 Nc6 c4 Bg4 e3
d4 d5 Nf3 Nc6 c4 e5
d4 d5 Nf3 Nc6 c4 e5 Nc3
d4 d5 Nf3 Nc6 c4 e5 Nxe5
d4 d5 Nf3 Nc6 c4 e5 cxd5
d4 d5 Nf3 Nc6 c4 e5 dxe5
d4 d5 Nf3 Nc6 c4 e5 e3
d4 d5 Nf3 Nc6 c4 e6
d4 d5 Nf3 Nc6 c4 e6 Nc3
d4 d5 Nf3 Nc6 c4 e6 e3
d4 d5 Nf3 Nc6 c4 e6 g3
d4 d5 Nf3 Nc6 e3
d4 d5 Nf3 Nc6 e3 Bf5
d4 d5 Nf3 Nc6 e3 Bg4
d4 d5 Nf3 Nc6 e3 Bg4 Bb5
d4 d5 Nf3 Nc6 e3 Bg4 Be2
d4 d5 Nf3 Nc6 e3 Bg4 Nbd2
d4 d5 Nf3 Nc6 e3 Bg4 c4
d4 d5 Nf3 Nc6 e3 Bg4 h3
d4 d5 Nf3 Nc6 e3 Nf6
d4 d5 Nf3 Nc6 e3 e6
d4 d5 Nf3 Nc6 g3
d4 d5 Nf3 Nc6 g3 Bf5
d4 d5 Nf3 Nc6 g3 Bf5 Bg2
d4 d5 Nf3 Nc6 g3 Bf5 a3
d4 d5 Nf3 Nc6 g3 Bf5 c3
d4 d5 Nf3 Nc6 g3 Bf5 c4
d4 d5 Nf3 Nc6 g3 Bg4
d4 d5 Nf3 Nc6 g3 Bg4 Bg2
d4 d5 Nf3 Nc6 g3 Bg4 Nbd2
d4 d5 Nf3 Nc6 g3 Nf6
d4 d5 Nf3 Nc6 g3 Nf6 Bg2
d4 d5 Nf3 Nc6 g3 g6
d4 d5 Nf3 Nc6 g3 g6 Bg2
d4 d5 Nf3 Nf6
d4 d5 Nf3 Nf6 Bf4
d4 d5 Nf3 Nf6 Bf4 Bf5
d4 d5 Nf3 Nf6 Bf4 Bf5 Nbd2
d4 d5 Nf3 Nf6 Bf4 Bf5 Nh4
d4 d5 Nf3 Nf6 Bf4 Bf5 c3
d4 d5 Nf3 Nf6 Bf4 Bf5 c4
d4 d5 Nf3 Nf6 Bf4 Bf5 e3
d4 d5 Nf3 Nf6 Bf4 c5
d4 d5 Nf3 Nf6 Bf4 c5 c3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 dxc5
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 dxc5 a5
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 dxc5 e6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 dxc5 e6 b4
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 dxc5 e6 e3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 Qb6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 Qb6 Qb3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 Qb6 Qc2
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 e6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 e6 Bd3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Nc6 e3 e6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 Nc6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 Nc6 dxc5
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 Nc6 e3
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 c4
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 c4 Qc2
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qb3 c4 Qxb6
d4 d5 Nf3 Nf6 Bf4 c5 c3 Qb6 Qc2
d4 d5 Nf3 Nf6 Bf4 c5 dxc5
d4 d5 Nf3 Nf6 Bf4 c5 e3
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2 Qb6
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2 Qb6 dxc5
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2 e6
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2 e6 c3
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qc2
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 e6
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 e6 Bd3
d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 e6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2 Nc6
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2 Nc6 c3
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2 Qb6
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2 Qb6 Rb1
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 Nbd2 Qb6 dxc5
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Bd6
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Bd6 Bb5+
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Bd6 Bg3
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Nc6
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Nc6 Bd3
d4 d5 Nf3 Nf6 Bf4 c5 e3 e6 c3 Nc6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c6
d4 d5 Nf3 Nf6 Bf4 c6 Nbd2
d4 d5 Nf3 Nf6 Bf4 c6 c3
d4 d5 Nf3 Nf6 Bf4 c6 e3
d4 d5 Nf3 Nf6 Bf4 c6 h3
d4 d5 Nf3 Nf6 Bf4 e6
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg3 O-O
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg3 O-O e3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg3 c5
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg3 c5 e3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg5
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg5 Be7
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 Bd6 Bg5 h6
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 c3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3 Nc6
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3 Nc6 c3
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3 Qb6
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3 Qb6 Rb1
d4 d5 Nf3 Nf6 Bf4 e6 Nbd2 c5 e3 Qb6 dxc5
d4 d5 Nf3 Nf6 Bf4 e6 c3
d4 d5 Nf3 Nf6 Bf4 e6 e3
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Nbd2
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O c4
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 c5
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 c5 Nbd2
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 c5 c3
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2 Bxf4
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2 Bxf4 exf4
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2 O-O
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2 O-O Bd3
d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Nbd2 O-O c3
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6 c3
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Qb6
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Qb6 Rb1
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Qb6 dxc5
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Bd6
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Bd6 Bb5+
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Bd6 Bg3
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6 Bd3
d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nbd2
d4 d5 Nf3 Nf6 Bf4 g6
d4 d5 Nf3 Nf6 Bf4 g6 Nc3
d4 d5 Nf3 Nf6 Bf4 g6 c3
d4 d5 Nf3 Nf6 Bf4 g6 c4
d4 d5 Nf3 Nf6 Bf4 g6 e3
d4 d5 Nf3 Nf6 Bf4 g6 h3
d4 d5 Nf3 Nf6 Bg5
d4 d5 Nf3 Nf6 Bg5 Nbd7
d4 d5 Nf3 Nf6 Bg5 Nbd7 Nbd2
d4 d5 Nf3 Nf6 Bg5 Nbd7 c4
d4 d5 Nf3 Nf6 Bg5 Nbd7 e3
d4 d5 Nf3 Nf6 Bg5 Ne4
d4 d5 Nf3 Nf6 Bg5 Ne4 Be3
d4 d5 Nf3 Nf6 Bg5 Ne4 Bf4
d4 d5 Nf3 Nf6 Bg5 Ne4 Bh4
d4 d5 Nf3 Nf6 Bg5 Ne4 h4
d4 d5 Nf3 Nf6 Bg5 c5
d4 d5 Nf3 Nf6 Bg5 c5 Bxf6
d4 d5 Nf3 Nf6 Bg5 c5 c3
d4 d5 Nf3 Nf6 Bg5 c5 dxc5
d4 d5 Nf3 Nf6 Bg5 c5 e3
d4 d5 Nf3 Nf6 Bg5 c6
d4 d5 Nf3 Nf6 Bg5 c6 Bxf6
d4 d5 Nf3 Nf6 Bg5 c6 Nbd2
d4 d5 Nf3 Nf6 Bg5 c6 c3
d4 d5 Nf3 Nf6 Bg5 c6 e3
d4 d5 Nf3 Nf6 Bg5 e6
d4 d5 Nf3 Nf6 Bg5 e6 Nbd2
d4 d5 Nf3 Nf6 Bg5 e6 c3
d4 d5 Nf3 Nf6 Bg5 e6 c4
d4 d5 Nf3 Nf6 Bg5 e6 e3
d4 d5 Nf3 Nf6 c4
d4 d5 Nf3 Nf6 c4 c6
d4 d5 Nf3 Nf6 c4 c6 Nc3
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 Bf5
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 Bf5 Ne5
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 Bf5 e3
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 e6
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 e6 e3
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 a4 e6 e4
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 e4
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 e4 b5
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 e4 b5 Be2
d4 d5 Nf3 Nf6 c4 c6 Nc3 dxc4 e4 b5 e5
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 dxc4
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 dxc4 a4
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 dxc4 e4
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 h6
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 h6 Bh4
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 Bg5 h6 Bxf6
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 Nbd7
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 Nbd7 Bd3
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 Nbd7 Qc2
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 a6
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 a6 Qc2
d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 a6 b3
d4 d5 Nf3 Nf6 c4 c6 Qb3
d4 d5 Nf3 Nf6 c4 c6 Qc2
d4 d5 Nf3 Nf6 c4 c6 cxd5
d4 d5 Nf3 Nf6 c4 c6 e3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 a6
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 a6 Bd3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 a6 Qb3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 e6
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 e6 Bd3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 Nc3 e6 Nh4
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 Nxd5
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 Nxd5 Bc4
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 Nxd5 Nc3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 cxd5
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 cxd5 Nc3
d4 d5 Nf3 Nf6 c4 c6 e3 Bf5 cxd5 cxd5 Qb3
d4 d5 Nf3 Nf6 c4 c6 e3 e6
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3 Nbd7
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3 Nbd7 O-O
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3 Nbd7 b3
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3 dxc4
d4 d5 Nf3 Nf6 c4 c6 e3 e6 Bd3 dxc4 Bxc4
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 Nbd7
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 Nbd7 Bb2
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 Nbd7 Bd3
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 c5
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 c5 Bb2
d4 d5 Nf3 Nf6 c4 c6 e3 e6 b3 c5 cxd5
d4 d5 Nf3 Nf6 c4 dxc4
d4 d5 Nf3 Nf6 c4 dxc4 Nc3
d4 d5 Nf3 Nf6 c4 dxc4 Qa4+
d4 d5 Nf3 Nf6 c4 dxc4 e3
d4 d5 Nf3 Nf6 c4 e6
d4 d5 Nf3 Nf6 c4 e6 Bg5
d4 d5 Nf3 Nf6 c4 e6 Nc3
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4 O-O
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4 O-O a3
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4 O-O e3
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4 c6
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bf4 c6 e3
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O Qc2
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 h6
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 h6 Bh4
d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 h6 Bxf6
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 dxc4
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 dxc4 a4
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 dxc4 e4
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 h6
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 h6 Bh4
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 Bg5 h6 Bxf6
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 Nbd7
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 Nbd7 Bd3
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 Nbd7 Qc2
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 a6
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 a6 Qc2
d4 d5 Nf3 Nf6 c4 e6 Nc3 c6 e3 a6 b3
d4 d5 Nf3 Nf6 c4 e6 cxd5
d4 d5 Nf3 Nf6 c4 e6 e3
d4 d5 Nf3 Nf6 c4 e6 g3
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Bd6
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Bd6 Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Bd6 Nc3
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Be7
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Qc2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 O-O
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 O-O Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 O-O Qc2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 dxc4
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 dxc4 Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 Bb4+ Nbd2 dxc4 Qc2
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 Nc6
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 Nc6 O-O
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 Nc6 Qa4
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 a6
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 a6 Ne5
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Bg2 a6 O-O
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+ Nbd7
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+ Nbd7 Bg2
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+ Nbd7 Qxc4
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+ c6
d4 d5 Nf3 Nf6 c4 e6 g3 dxc4 Qa4+ c6 Qxc4
d4 d5 Nf3 Nf6 e3
d4 d5 Nf3 Nf6 e3 Bf5
d4 d5 Nf3 Nf6 e3 Bf5 Bd3
d4 d5 Nf3 Nf6 e3 Bf5 Be2
d4 d5 Nf3 Nf6 e3 Bf5 Nbd2
d4 d5 Nf3 Nf6 e3 Bf5 b3
d4 d5 Nf3 Nf6 e3 Bf5 c4
d4 d5 Nf3 Nf6 e3 c5
d4 d5 Nf3 Nf6 e3 c5 Nbd2
d4 d5 Nf3 Nf6 e3 c5 b3
d4 d5 Nf3 Nf6 e3 c5 c3
d4 d5 Nf3 Nf6 e3 c5 c4
d4 d5 Nf3 Nf6 e3 c5 dxc5
d4 d5 Nf3 Nf6 e3 c6
d4 d5 Nf3 Nf6 e3 c6 Bd3
d4 d5 Nf3 Nf6 e3 c6 Be2
d4 d5 Nf3 Nf6 e3 c6 Nbd2
d4 d5 Nf3 Nf6 e3 c6 b3
d4 d5 Nf3 Nf6 e3 c6 c4
d4 d5 Nf3 Nf6 e3 e6
d4 d5 Nf3 Nf6 e3 e6 Bd3
d4 d5 Nf3 Nf6 e3 e6 Be2
d4 d5 Nf3 Nf6 e3 e6 Nbd2
d4 d5 Nf3 Nf6 e3 e6 b3
d4 d5 Nf3 Nf6 e3 e6 c4
d4 d5 Nf3 Nf6 e3 g6
d4 d5 Nf3 Nf6 e3 g6 Bd3
d4 d5 Nf3 Nf6 e3 g6 Be2
d4 d5 Nf3 Nf6 e3 g6 Nbd2
d4 d5 Nf3 Nf6 e3 g6 b3
d4 d5 Nf3 Nf6 e3 g6 c4
d4 d5 Nf3 Nf6 g3
d4 d5 Nf3 Nf6 g3 Bf5
d4 d5 Nf3 Nf6 g3 Bf5 Bg2
d4 d5 Nf3 Nf6 g3 Bf5 Nh4
d4 d5 Nf3 Nf6 g3 Bf5 c4
d4 d5 Nf3 Nf6 g3 c5
d4 d5 Nf3 Nf6 g3 c5 Bg2
d4 d5 Nf3 Nf6 g3 c5 c3
d4 d5 Nf3 Nf6 g3 c5 c4
d4 d5 Nf3 Nf6 g3 c5 dxc5
d4 d5 Nf3 Nf6 g3 c6
d4 d5 Nf3 Nf6 g3 c6 Bg2
d4 d5 Nf3 Nf6 g3 c6 c4
d4 d5 Nf3 Nf6 g3 e6
d4 d5 Nf3 Nf6 g3 e6 Bg2
d4 d5 Nf3 Nf6 g3 e6 c4
d4 d5 Nf3 Nf6 g3 g6
d4 d5 Nf3 Nf6 g3 g6 Bg2
d4 d5 Nf3 Nf6 g3 g6 c4
d4 d5 Nf3 c5
d4 d5 Nf3 c5 c3
d4 d5 Nf3 c5 c3 Nc6
d4 d5 Nf3 c5 c3 Nc6 Bf4
d4 d5 Nf3 c5 c3 Nc6 dxc5
d4 d5 Nf3 c5 c3 Nc6 e3
d4 d5 Nf3 c5 c3 Nc6 g3
d4 d5 Nf3 c5 c3 Nd7
d4 d5 Nf3 c5 c3 Nf6
d4 d5 Nf3 c5 c3 Nf6 Bf4
d4 d5 Nf3 c5 c3 Nf6 Bg5
d4 d5 Nf3 c5 c3 Nf6 dxc5
d4 d5 Nf3 c5 c3 Nf6 e3
d4 d5 Nf3 c5 c3 Nf6 g3
d4 d5 Nf3 c5 c3 cxd4
d4 d5 Nf3 c5 c3 cxd4 cxd4
d4 d5 Nf3 c5 c3 e6
d4 d5 Nf3 c5 c3 e6 Bf4
d4 d5 Nf3 c5 c3 e6 Bg5
d4 d5 Nf3 c5 c3 e6 e3
d4 d5 Nf3 c5 c3 e6 g3
d4 d5 Nf3 c5 c4
d4 d5 Nf3 c5 c4 Nf6
d4 d5 Nf3 c5 c4 Nf6 Nc3
d4 d5 Nf3 c5 c4 Nf6 cxd5
d4 d5 Nf3 c5 c4 Nf6 dxc5
d4 d5 Nf3 c5 c4 Nf6 e3
d4 d5 Nf3 c5 c4 Nf6 g3
d4 d5 Nf3 c5 c4 cxd4
d4 d5 Nf3 c5 c4 cxd4 Qxd4
d4 d5 Nf3 c5 c4 cxd4 cxd5
d4 d5 Nf3 c5 c4 cxd4 e3
d4 d5 Nf3 c5 c4 dxc4
d4 d5 Nf3 c5 c4 dxc4 Nc3
d4 d5 Nf3 c5 c4 dxc4 Qa4+
d4 d5 Nf3 c5 c4 dxc4 d5
d4 d5 Nf3 c5 c4 dxc4 e3
d4 d5 Nf3 c5 c4 dxc4 e4
d4 d5 Nf3 c5 c4 e6
d4 d5 Nf3 c5 c4 e6 Nc3
d4 d5 Nf3 c5 c4 e6 cxd5
d4 d5 Nf3 c5 c4 e6 e3
d4 d5 Nf3 c5 c4 e6 g3
d4 d5 Nf3 c5 dxc5
d4 d5 Nf3 c5 dxc5 Nc6
d4 d5 Nf3 c5 dxc5 Nc6 a3
d4 d5 Nf3 c5 dxc5 Nc6 c3
d4 d5 Nf3 c5 dxc5 Nc6 e3
d4 d5 Nf3 c5 dxc5 Nc6 e4
d4 d5 Nf3 c5 dxc5 Nf6
d4 d5 Nf3 c5 dxc5 Nf6 a3
d4 d5 Nf3 c5 dxc5 Nf6 c3
d4 d5 Nf3 c5 dxc5 Nf6 c4
d4 d5 Nf3 c5 dxc5 Nf6 e3
d4 d5 Nf3 c5 dxc5 Qa5+
d4 d5 Nf3 c5 dxc5 e6
d4 d5 Nf3 c5 dxc5 e6 Be3
d4 d5 Nf3 c5 dxc5 e6 a3
d4 d5 Nf3 c5 dxc5 e6 c4
d4 d5 Nf3 c5 dxc5 e6 e3
d4 d5 Nf3 c5 dxc5 e6 e4
d4 d5 Nf3 c5 e3
d4 d5 Nf3 c5 e3 Nc6
d4 d5 Nf3 c5 e3 Nc6 Be2
d4 d5 Nf3 c5 e3 Nc6 Nbd2
d4 d5 Nf3 c5 e3 Nc6 b3
d4 d5 Nf3 c5 e3 Nc6 c3
d4 d5 Nf3 c5 e3 Nc6 c4
d4 d5 Nf3 c5 e3 Nf6
d4 d5 Nf3 c5 e3 Nf6 Nbd2
d4 d5 Nf3 c5 e3 Nf6 b3
d4 d5 Nf3 c5 e3 Nf6 c3
d4 d5 Nf3 c5 e3 Nf6 c4
d4 d5 Nf3 c5 e3 Nf6 dxc5
d4 d5 Nf3 c5 e3 cxd4
d4 d5 Nf3 c5 e3 cxd4 exd4
d4 d5 Nf3 c5 e3 e6
d4 d5 Nf3 c5 e3 e6 Bd3
d4 d5 Nf3 c5 e3 e6 Nbd2
d4 d5 Nf3 c5 e3 e6 b3
d4 d5 Nf3 c5 e3 e6 c3
d4 d5 Nf3 c5 e3 e6 c4
d4 d5 Nf3 c5 g3
d4 d5 Nf3 c5 g3 Nc6
d4 d5 Nf3 c5 g3 Nc6 Bg2
d4 d5 Nf3 c5 g3 Nf6
d4 d5 Nf3 c5 g3 cxd4
d4 d5 Nf3 c5 g3 cxd4 Bg2
d4 d5 Nf3 c5 g3 cxd4 Nxd4
d4 d5 Nf3 c5 g3 e6
d4 d5 Nf3 c6
d4 d5 Nf3 c6 Bf4
d4 d5 Nf3 c6 Bf4 Bf5
d4 d5 Nf3 c6 Bf4 Bf5 Nbd2
d4 d5 Nf3 c6 Bf4 Bf5 c3
d4 d5 Nf3 c6 Bf4 Bf5 c4
d4 d5 Nf3 c6 Bf4 Bf5 e3
d4 d5 Nf3 c6 Bf4 Bg4
d4 d5 Nf3 c6 Bf4 Bg4 Nbd2
d4 d5 Nf3 c6 Bf4 Bg4 Ne5
d4 d5 Nf3 c6 Bf4 Bg4 e3
d4 d5 Nf3 c6 Bf4 Nf6
d4 d5 Nf3 c6 Bf4 Nf6 Nbd2
d4 d5 Nf3 c6 Bf4 Nf6 c3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 Nbd2
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 Nbd2 Nbd7
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 Nbd2 e6
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 Nbd2 e6 Qb3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 Nbd2 e6 e3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 e3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 e3 Qb6
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 e3 e6
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 e3 e6 Bd3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Bf5 e3 e6 Nbd2
d4 d5 Nf3 c6 Bf4 Nf6 c3 Qb6
d4 d5 Nf3 c6 Bf4 Nf6 c3 Qb6 Qb3
d4 d5 Nf3 c6 Bf4 Nf6 c3 Qb6 Qb3 Bf5
d4 d5 Nf3 c6 Bf4 Nf6 c3 Qb6 Qb3 Bf5 Nbd2
d4 d5 Nf3 c6 Bf4 Nf6 c3 Qb6 Qb3 Bf5 e3
d4 d5 Nf3 c6 Bf4 Nf6 e3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 Bd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 Bd3 Bg6
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 Bd3 Bxd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 Bd3 Bxd3 cxd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 c4
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 c4 Qb6
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 c4 e6
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 c4 e6 Nc3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bf5 c4 e6 Qb3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 Nbd7
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 Nbd7 Bd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 Nbd7 h3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 e6
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 e6 Bd3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 Nbd2 e6 h3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Bxf3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Bxf3 Qxf3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Bxf3 gxf3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Nbd7
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Nbd7 Nc3
d4 d5 Nf3 c6 Bf4 Nf6 e3 Bg4 c4 Nbd7 Qb3
d4 d5 Nf3 c6 Bf4 Nf6 h3
d4 d5 Nf3 c6 Bf4 Qb6
d4 d5 Nf3 c6 Bf4 Qb6 Nbd2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 Nbd2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 Nf6
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 Nf6 Be2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 Nf6 c4
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 e6
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 e6 Be2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Bf5 e3 e6 Nbd2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Bf5
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Bf5 Be2
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Bf5 c4
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Nh5
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Nh5 Be5
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 e3 Nh5 Bg3
d4 d5 Nf3 c6 Bf4 Qb6 Qc1 Nf6 h3
d4 d5 Nf3 c6 Bf4 Qb6 b3
d4 d5 Nf3 c6 Bf4 Qb6 b3 Bf5
d4 d5 Nf3 c6 Bf4 Qb6 b3 Nf6
d4 d5 Nf3 c6 Bf4 e6
d4 d5 Nf3 c6 c3
d4 d5 Nf3 c6 c3 Bf5
d4 d5 Nf3 c6 c3 Bf5 Bf4
d4 d5 Nf3 c6 c3 Bf5 Bg5
d4 d5 Nf3 c6 c3 Bf5 Nbd2
d4 d5 Nf3 c6 c3 Bf5 Qb3
d4 d5 Nf3 c6 c3 Bf5 e3
d4 d5 Nf3 c6 c3 Bg4
d4 d5 Nf3 c6 c3 Bg4 Bf4
d4 d5 Nf3 c6 c3 Bg4 Ne5
d4 d5 Nf3 c6 c3 Bg4 Qb3
d4 d5 Nf3 c6 c3 Nf6
d4 d5 Nf3 c6 c3 Nf6 Bf4
d4 d5 Nf3 c6 c3 Nf6 Bg5
d4 d5 Nf3 c6 c3 Nf6 Nbd2
d4 d5 Nf3 c6 c3 Nf6 Qc2
d4 d5 Nf3 c6 c3 Nf6 h3
d4 d5 Nf3 c6 c3 e6
d4 d5 Nf3 c6 c3 g6
d4 d5 Nf3 c6 c4
d4 d5 Nf3 c6 c4 Nf6
d4 d5 Nf3 c6 c4 Nf6 Nc3
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 Bf5
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 Bf5 Ne5
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 Bf5 e3
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 e6
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 e6 e3
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 a4 e6 e4
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 e4
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 e4 b5
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 e4 b5 Be2
d4 d5 Nf3 c6 c4 Nf6 Nc3 dxc4 e4 b5 e5
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 dxc4
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 dxc4 a4
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 dxc4 e4
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 h6
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 h6 Bh4
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 Bg5 h6 Bxf6
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 Nbd7
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 Nbd7 Bd3
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 Nbd7 Qc2
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 a6
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 a6 Qc2
d4 d5 Nf3 c6 c4 Nf6 Nc3 e6 e3 a6 b3
d4 d5 Nf3 c6 c4 Nf6 Qb3
d4 d5 Nf3 c6 c4 Nf6 Qc2
d4 d5 Nf3 c6 c4 Nf6 cxd5
d4 d5 Nf3 c6 c4 Nf6 e3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 a6
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 a6 Bd3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 a6 Qb3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 e6
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 e6 Bd3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 Nc3 e6 Nh4
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 Nxd5
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 Nxd5 Bc4
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 Nxd5 Nc3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 cxd5
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 cxd5 Nc3
d4 d5 Nf3 c6 c4 Nf6 e3 Bf5 cxd5 cxd5 Qb3
d4 d5 Nf3 c6 c4 Nf6 e3 e6
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3 Nbd7
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3 Nbd7 O-O
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3 Nbd7 b3
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3 dxc4
d4 d5 Nf3 c6 c4 Nf6 e3 e6 Bd3 dxc4 Bxc4
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 Nbd7
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 Nbd7 Bb2
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 Nbd7 Bd3
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 c5
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 c5 Bb2
d4 d5 Nf3 c6 c4 Nf6 e3 e6 b3 c5 cxd5
d4 d5 Nf3 c6 c4 dxc4
d4 d5 Nf3 c6 c4 dxc4 Nc3
d4 d5 Nf3 c6 c4 dxc4 a4
d4 d5 Nf3 c6 c4 dxc4 e3
d4 d5 Nf3 c6 c4 dxc4 e4
d4 d5 Nf3 c6 c4 dxc4 g3
d4 d5 Nf3 c6 c4 e6
d4 d5 Nf3 c6 c4 e6 Nbd2
d4 d5 Nf3 c6 c4 e6 Nc3
d4 d5 Nf3 c6 c4 e6 Qc2
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 Nbd7
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 Nbd7 cxd5
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 Nbd7 e3
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 h6
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 h6 Bh4
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 Bg5 h6 Bxf6
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3 Nbd7
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3 Nbd7 Bg2
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3 Nbd7 Nbd2
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3 dxc4
d4 d5 Nf3 c6 c4 e6 Qc2 Nf6 g3 dxc4 Qxc4
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 Nf6
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 Nf6 Bg5
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 Nf6 g3
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 b5
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 b5 Qb3
d4 d5 Nf3 c6 c4 e6 Qc2 dxc4 Qxc4 b5 Qc2
d4 d5 Nf3 c6 c4 e6 e3
d4 d5 Nf3 c6 c4 e6 e3 Nf6
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3 Nbd7
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3 Nbd7 O-O
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3 Nbd7 b3
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3 dxc4
d4 d5 Nf3 c6 c4 e6 e3 Nf6 Bd3 dxc4 Bxc4
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 Nbd7
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 Nbd7 Bb2
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 Nbd7 Bd3
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 c5
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 c5 Bb2
d4 d5 Nf3 c6 c4 e6 e3 Nf6 b3 c5 cxd5
d4 d5 Nf3 c6 c4 e6 e3 f5
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Bd6
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Bd6 O-O
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Bd6 b3
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Nf6
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Nf6 O-O
d4 d5 Nf3 c6 c4 e6 e3 f5 Bd3 Nf6 Qc2
d4 d5 Nf3 c6 c4 e6 e3 f5 Be2
d4 d5 Nf3 c6 c4 e6 e3 f5 Be2 Bd6
d4 d5 Nf3 c6 c4 e6 e3 f5 Be2 Nf6
d4 d5 Nf3 c6 c4 e6 e3 f5 Be2 Nf6 O-O
d4 d5 Nf3 c6 c4 e6 g3
d4 d5 Nf3 c6 e3
d4 d5 Nf3 c6 e3 Bf5
d4 d5 Nf3 c6 e3 Bf5 Bd3
d4 d5 Nf3 c6 e3 Bf5 Be2
d4 d5 Nf3 c6 e3 Bf5 Nbd2
d4 d5 Nf3 c6 e3 Bf5 Nh4
d4 d5 Nf3 c6 e3 Bf5 c4
d4 d5 Nf3 c6 e3 Bg4
d4 d5 Nf3 c6 e3 Bg4 Bd3
d4 d5 Nf3 c6 e3 Bg4 Be2
d4 d5 Nf3 c6 e3 Bg4 Nbd2
d4 d5 Nf3 c6 e3 Bg4 c4
d4 d5 Nf3 c6 e3 Bg4 h3
d4 d5 Nf3 c6 e3 Nf6
d4 d5 Nf3 c6 e3 Nf6 Bd3
d4 d5 Nf3 c6 e3 Nf6 Be2
d4 d5 Nf3 c6 e3 Nf6 Nbd2
d4 d5 Nf3 c6 e3 Nf6 b3
d4 d5 Nf3 c6 e3 Nf6 c4
d4 d5 Nf3 c6 e3 e6
d4 d5 Nf3 c6 e3 e6 Bd3
d4 d5 Nf3 c6 e3 e6 Nbd2
d4 d5 Nf3 c6 e3 e6 b3
d4 d5 Nf3 c6 e3 e6 c4
d4 d5 Nf3 c6 e3 f5
d4 d5 Nf3 c6 g3
d4 d5 Nf3 c6 g3 Bf5
d4 d5 Nf3 c6 g3 Bf5 Bg2
d4 d5 Nf3 c6 g3 Bf5 c4
d4 d5 Nf3 c6 g3 Bg4
d4 d5 Nf3 c6 g3 Bg4 Bg2
d4 d5 Nf3 c6 g3 Bg4 Nbd2
d4 d5 Nf3 c6 g3 Bg4 Ne5
d4 d5 Nf3 c6 g3 Nf6
d4 d5 Nf3 c6 g3 Nf6 Bg2
d4 d5 Nf3 c6 g3 Nf6 c4
d4 d5 Nf3 c6 g3 e6
d4 d5 Nf3 c6 g3 g6
d4 d5 Nf3 e6
d4 d5 Nf3 e6 Bf4
d4 d5 Nf3 e6 Bf4 Bd6
d4 d5 Nf3 e6 Bf4 Bd6 Bg3
d4 d5 Nf3 e6 Bf4 Bd6 Bxd6
d4 d5 Nf3 e6 Bf4 Bd6 e3
d4 d5 Nf3 e6 Bf4 Nf6
d4 d5 Nf3 e6 Bf4 Nf6 Nbd2
d4 d5 Nf3 e6 Bf4 Nf6 c3
d4 d5 Nf3 e6 Bf4 Nf6 e3
d4 d5 Nf3 e6 Bf4 c5
d4 d5 Nf3 e6 Bf4 c5 c3
d4 d5 Nf3 e6 Bf4 c5 e3
d4 d5 Nf3 e6 Bf4 c6
d4 d5 Nf3 e6 Bf4 f5
d4 d5 Nf3 e6 Bg5
d4 d5 Nf3 e6 Bg5 Be7
d4 d5 Nf3 e6 Bg5 Be7 Bxe7
d4 d5 Nf3 e6 Bg5 Be7 h4
d4 d5 Nf3 e6 Bg5 Nf6
d4 d5 Nf3 e6 Bg5 Nf6 Nbd2
d4 d5 Nf3 e6 Bg5 Nf6 c3
d4 d5 Nf3 e6 Bg5 Nf6 c4
d4 d5 Nf3 e6 Bg5 Nf6 e3
d4 d5 Nf3 e6 Bg5 f6
d4 d5 Nf3 e6 c4
d4 d5 Nf3 e6 c4 Nf6
d4 d5 Nf3 e6 c4 Nf6 Bg5
d4 d5 Nf3 e6 c4 Nf6 Nc3
d4 d5 Nf3 e6 c4 Nf6 cxd5
d4 d5 Nf3 e6 c4 Nf6 e3
d4 d5 Nf3 e6 c4 Nf6 g3
d4 d5 Nf3 e6 c4 a6
d4 d5 Nf3 e6 c4 a6 Bg5
d4 d5 Nf3 e6 c4 a6 Nbd2
d4 d5 Nf3 e6 c4 a6 cxd5
d4 d5 Nf3 e6 c4 a6 e3
d4 d5 Nf3 e6 c4 a6 g3
d4 d5 Nf3 e6 c4 c5
d4 d5 Nf3 e6 c4 c5 Nc3
d4 d5 Nf3 e6 c4 c5 cxd5
d4 d5 Nf3 e6 c4 c5 e3
d4 d5 Nf3 e6 c4 c5 g3
d4 d5 Nf3 e6 c4 c6
d4 d5 Nf3 e6 c4 c6 Nbd2
d4 d5 Nf3 e6 c4 c6 Nc3
d4 d5 Nf3 e6 c4 c6 Qc2
d4 d5 Nf3 e6 c4 c6 e3
d4 d5 Nf3 e6 c4 c6 g3
d4 d5 Nf3 e6 c4 dxc4
d4 d5 Nf3 e6 c4 dxc4 Nc3
d4 d5 Nf3 e6 c4 dxc4 Qa4+
d4 d5 Nf3 e6 c4 dxc4 e3
d4 d5 Nf3 e6 c4 dxc4 e4
d4 d5 Nf3 e6 c4 dxc4 g3
d4 d5 Nf3 e6 e3
d4 d5 Nf3 e6 e3 Bd6
d4 d5 Nf3 e6 e3 Bd6 Bd3
d4 d5 Nf3 e6 e3 Bd6 Nbd2
d4 d5 Nf3 e6 e3 Bd6 b3
d4 d5 Nf3 e6 e3 Bd6 c4
d4 d5 Nf3 e6 e3 Nf6
d4 d5 Nf3 e6 e3 Nf6 Bd3
d4 d5 Nf3 e6 e3 Nf6 Be2
d4 d5 Nf3 e6 e3 Nf6 Nbd2
d4 d5 Nf3 e6 e3 Nf6 b3
d4 d5 Nf3 e6 e3 Nf6 c4
d4 d5 Nf3 e6 e3 c5
d4 d5 Nf3 e6 e3 c5 Bd3
d4 d5 Nf3 e6 e3 c5 Nbd2
d4 d5 Nf3 e6 e3 c5 b3
d4 d5 Nf3 e6 e3 c5 c3
d4 d5 Nf3 e6 e3 c5 c4
d4 d5 Nf3 e6 e3 c6
d4 d5 Nf3 e6 e3 c6 Bd3
d4 d5 Nf3 e6 e3 c6 Nbd2
d4 d5 Nf3 e6 e3 c6 b3
d4 d5 Nf3 e6 e3 c6 c4
d4 d5 Nf3 e6 e3 f5
d4 d5 Nf3 e6 e3 f5 Bd3
d4 d5 Nf3 e6 e3 f5 Be2
d4 d5 Nf3 e6 e3 f5 Ne5
d4 d5 Nf3 e6 e3 f5 c4
d4 d5 Nf3 e6 e3 f5 g4
d4 d5 Nf3 e6 g3
d4 d5 Nf3 e6 g3 Nf6
d4 d5 Nf3 e6 g3 Nf6 Bg2
d4 d5 Nf3 e6 g3 Nf6 c4
d4 d5 Nf3 e6 g3 b5
d4 d5 Nf3 e6 g3 b5 Bg2
d4 d5 Nf3 e6 g3 b5 Qd3
d4 d5 Nf3 e6 g3 b5 a4
d4 d5 Nf3 e6 g3 c5
d4 d5 Nf3 e6 g3 c5 Bg2
d4 d5 Nf3 e6 g3 c5 c3
d4 d5 Nf3 e6 g3 c5 c4
d4 d5 Nf3 e6 g3 c6
d4 d5 Nf3 e6 g3 c6 Bg2
d4 d5 Nf3 e6 g3 f5
d4 d5 Nf3 e6 g3 f5 Bg2
d4 d5 Nf3 e6 g3 f5 c4
d4 d5 c4
d4 d5 c4 Nc6
d4 d5 c4 Nc6 Nc3
d4 d5 c4 Nc6 Nc3 Nf6
d4 d5 c4 Nc6 Nc3 Nf6 Bf4
d4 d5 c4 Nc6 Nc3 Nf6 Bg5
d4 d5 c4 Nc6 Nc3 Nf6 Nf3
d4 d5 c4 Nc6 Nc3 Nf6 cxd5
d4 d5 c4 Nc6 Nc3 Nf6 e3
d4 d5 c4 Nc6 Nc3 dxc4
d4 d5 c4 Nc6 Nc3 dxc4 Nf3
d4 d5 c4 Nc6 Nc3 dxc4 d5
d4 d5 c4 Nc6 Nc3 dxc4 e3
d4 d5 c4 Nc6 Nc3 e5
d4 d5 c4 Nc6 Nc3 e5 Nf3
d4 d5 c4 Nc6 Nc3 e5 cxd5
d4 d5 c4 Nc6 Nc3 e6
d4 d5 c4 Nc6 Nc3 e6 Nf3
d4 d5 c4 Nc6 Nc3 e6 e3
d4 d5 c4 Nc6 Nf3
d4 d5 c4 Nc6 Nf3 Bg4
d4 d5 c4 Nc6 Nf3 Bg4 Nc3
d4 d5 c4 Nc6 Nf3 Bg4 Qa4
d4 d5 c4 Nc6 Nf3 Bg4 cxd5
d4 d5 c4 Nc6 Nf3 Bg4 e3
d4 d5 c4 Nc6 Nf3 e5
d4 d5 c4 Nc6 Nf3 e5 Nc3
d4 d5 c4 Nc6 Nf3 e5 Nxe5
d4 d5 c4 Nc6 Nf3 e5 cxd5
d4 d5 c4 Nc6 Nf3 e5 dxe5
d4 d5 c4 Nc6 Nf3 e5 e3
d4 d5 c4 Nc6 Nf3 e6
d4 d5 c4 Nc6 Nf3 e6 Nc3
d4 d5 c4 Nc6 Nf3 e6 e3
d4 d5 c4 Nc6 Nf3 e6 g3
d4 d5 c4 Nc6 cxd5
d4 d5 c4 Nc6 cxd5 Qxd5
d4 d5 c4 Nc6 cxd5 Qxd5 Nf3
d4 d5 c4 Nc6 cxd5 Qxd5 e3
d4 d5 c4 Nc6 e3
d4 d5 c4 Nc6 e3 Nf6
d4 d5 c4 Nc6 e3 dxc4
d4 d5 c4 Nc6 e3 e5
d4 d5 c4 Nc6 e3 e5 Nf3
d4 d5 c4 Nc6 e3 e5 cxd5
d4 d5 c4 Nc6 e3 e5 dxe5
d4 d5 c4 Nc6 e3 e6
d4 d5 c4 c6
d4 d5 c4 c6 Nc3
d4 d5 c4 c6 Nc3 Nf6
d4 d5 c4 c6 Nc3 Nf6 Nf3
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 Bf5
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 Bf5 Ne5
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 Bf5 e3
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 e6
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 e6 e3
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 a4 e6 e4
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 e4
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 e4 b5
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 e4 b5 Be2
d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 e4 b5 e5
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 dxc4
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 dxc4 a4
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 dxc4 e4
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 h6
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 Bg5 h6 Bxf6
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 Nbd7
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 Nbd7 Bd3
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 Nbd7 Qc2
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 a6
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 a6 Qc2
d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 e3 a6 b3
d4 d5 c4 c6 Nc3 Nf6 cxd5
d4 d5 c4 c6 Nc3 Nf6 e3
d4 d5 c4 c6 Nc3 Nf6 e3 a6
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 Bf5
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 Bf5 Bd3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 Bf5 Qb3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 b5
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 b5 b3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Nf3 b5 c5
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 e6
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 e6 Bd2
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 e6 Nf3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 g6
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 g6 Bd3
d4 d5 c4 c6 Nc3 Nf6 e3 a6 Qc2 g6 Nf3
d4 d5 c4 c6 Nc3 Nf6 e3 e6
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 a6
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 a6 Qc2
d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 a6 b3
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Bb4
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Bb4 Bb2
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Bb4 Bd2
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Nbd7
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Nbd7 Bb2
d4 d5 c4 c6 Nc3 Nf6 e3 e6 b3 Nbd7 Bd3
d4 d5 c4 c6 Nc3 dxc4
d4 d5 c4 c6 Nc3 dxc4 Nf3
d4 d5 c4 c6 Nc3 dxc4 a4
d4 d5 c4 c6 Nc3 dxc4 e3
d4 d5 c4 c6 Nc3 dxc4 e3 Be6
d4 d5 c4 c6 Nc3 dxc4 e3 Be6 Nf3
d4 d5 c4 c6 Nc3 dxc4 e3 Be6 a4
d4 d5 c4 c6 Nc3 dxc4 e3 b5
d4 d5 c4 c6 Nc3 dxc4 e3 b5 a4
d4 d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4
d4 d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Na2
d4 d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
d4 d5 c4 c6 Nc3 dxc4 e4
d4 d5 c4 c6 Nc3 dxc4 e4 b5
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 a6
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 a6 Nf3
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 a6 axb5
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 b4
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 b4 Na2
d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 b4 Nb1
d4 d5 c4 c6 Nc3 dxc4 e4 e5
d4 d5 c4 c6 Nc3 dxc4 e4 e5 Nf3
d4 d5 c4 c6 Nc3 dxc4 e4 e5 dxe5
d4 d5 c4 c6 Nc3 e5
d4 d5 c4 c6 Nc3 e5 cxd5
d4 d5 c4 c6 Nc3 e5 dxe5
d4 d5 c4 c6 Nc3 e5 e3
d4 d5 c4 c6 Nc3 e6
d4 d5 c4 c6 Nc3 e6 Nf3
d4 d5 c4 c6 Nc3 e6 cxd5
d4 d5 c4 c6 Nc3 e6 e3
d4 d5 c4 c6 Nc3 e6 e4
d4 d5 c4 c6 Nf3
d4 d5 c4 c6 Nf3 Nf6
d4 d5 c4 c6 Nf3 Nf6 Nc3
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 e6
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 e6 e3
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 e6 e4
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 Be2
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 a4
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 a6
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 a6 Qc2
d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 a6 b3
d4 d5 c4 c6 Nf3 Nf6 Qb3
d4 d5 c4 c6 Nf3 Nf6 Qc2
d4 d5 c4 c6 Nf3 Nf6 cxd5
d4 d5 c4 c6 Nf3 Nf6 e3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 a6
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 a6 Bd3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 a6 Qb3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Bd3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 Nxd5
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 Nxd5 Bc4
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 Nxd5 Nc3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Nc3
d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3
d4 d5 c4 c6 Nf3 Nf6 e3 e6
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3 Nbd7
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3 Nbd7 O-O
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3 Nbd7 b3
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3 dxc4
d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3 dxc4 Bxc4
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 Nbd7
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 Nbd7 Bb2
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 Nbd7 Bd3
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 c5
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 c5 Bb2
d4 d5 c4 c6 Nf3 Nf6 e3 e6 b3 c5 cxd5
d4 d5 c4 c6 Nf3 dxc4
d4 d5 c4 c6 Nf3 dxc4 Nc3
d4 d5 c4 c6 Nf3 dxc4 a4
d4 d5 c4 c6 Nf3 dxc4 e3
d4 d5 c4 c6 Nf3 dxc4 e4
d4 d5 c4 c6 Nf3 dxc4 g3
d4 d5 c4 c6 Nf3 e6
d4 d5 c4 c6 Nf3 e6 Nbd2
d4 d5 c4 c6 Nf3 e6 Nc3
d4 d5 c4 c6 Nf3 e6 Qc2
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 Nbd7
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 Nbd7 cxd5
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 Nbd7 e3
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 h6
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 h6 Bh4
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 Bg5 h6 Bxf6
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3 Nbd7
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3 Nbd7 Bg2
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3 Nbd7 Nbd2
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3 dxc4
d4 d5 c4 c6 Nf3 e6 Qc2 Nf6 g3 dxc4 Qxc4
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 Nf6
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 Nf6 Bg5
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 Nf6 g3
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 b5
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 b5 Qb3
d4 d5 c4 c6 Nf3 e6 Qc2 dxc4 Qxc4 b5 Qc2
d4 d5 c4 c6 Nf3 e6 e3
d4 d5 c4 c6 Nf3 e6 e3 Nf6
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3 Nbd7
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3 Nbd7 O-O
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3 Nbd7 b3
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3 dxc4
d4 d5 c4 c6 Nf3 e6 e3 Nf6 Bd3 dxc4 Bxc4
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 Nbd7
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 Nbd7 Bb2
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 Nbd7 Bd3
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 c5
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 c5 Bb2
d4 d5 c4 c6 Nf3 e6 e3 Nf6 b3 c5 cxd5
d4 d5 c4 c6 Nf3 e6 e3 f5
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Bd6
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Bd6 O-O
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Bd6 b3
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Nf6
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Nf6 O-O
d4 d5 c4 c6 Nf3 e6 e3 f5 Bd3 Nf6 Qc2
d4 d5 c4 c6 Nf3 e6 e3 f5 Be2
d4 d5 c4 c6 Nf3 e6 e3 f5 Be2 Bd6
d4 d5 c4 c6 Nf3 e6 e3 f5 Be2 Nf6
d4 d5 c4 c6 Nf3 e6 e3 f5 Be2 Nf6 O-O
d4 d5 c4 c6 Nf3 e6 g3
d4 d5 c4 c6 cxd5
d4 d5 c4 c6 cxd5 cxd5
d4 d5 c4 c6 cxd5 cxd5 Bf4
d4 d5 c4 c6 cxd5 cxd5 Bg5
d4 d5 c4 c6 cxd5 cxd5 Nc3
d4 d5 c4 c6 cxd5 cxd5 Nf3
d4 d5 c4 c6 e3
d4 d5 c4 c6 e3 Bf5
d4 d5 c4 c6 e3 Bf5 Bd3
d4 d5 c4 c6 e3 Bf5 Nc3
d4 d5 c4 c6 e3 Bf5 Nf3
d4 d5 c4 c6 e3 Bf5 Qb3
d4 d5 c4 c6 e3 Bf5 cxd5
d4 d5 c4 c6 e3 Nf6
d4 d5 c4 c6 e3 Nf6 Bd3
d4 d5 c4 c6 e3 Nf6 Nc3
d4 d5 c4 c6 e3 Nf6 Nf3
d4 d5 c4 c6 e3 e6
d4 d5 c4 c6 e3 e6 Bd3
d4 d5 c4 c6 e3 e6 Nc3
d4 d5 c4 c6 e3 e6 Nf3
d4 d5 c4 dxc4
d4 d5 c4 dxc4 Nc3
d4 d5 c4 dxc4 Nc3 Nf6
d4 d5 c4 dxc4 Nc3 Nf6 Bg5
d4 d5 c4 dxc4 Nc3 Nf6 Nf3
d4 d5 c4 dxc4 Nc3 Nf6 e3
d4 d5 c4 dxc4 Nc3 Nf6 e4
d4 d5 c4 dxc4 Nc3 a6
d4 d5 c4 dxc4 Nc3 a6 Nf3
d4 d5 c4 dxc4 Nc3 a6 a4
d4 d5 c4 dxc4 Nc3 a6 e3
d4 d5 c4 dxc4 Nc3 a6 e4
d4 d5 c4 dxc4 Nc3 a6 g3
d4 d5 c4 dxc4 Nc3 c5
d4 d5 c4 dxc4 Nc3 c6
d4 d5 c4 dxc4 Nc3 e5
d4 d5 c4 dxc4 Nc3 e5 Nf3
d4 d5 c4 dxc4 Nc3 e5 d5
d4 d5 c4 dxc4 Nc3 e5 dxe5
d4 d5 c4 dxc4 Nc3 e5 e3
d4 d5 c4 dxc4 Nf3
d4 d5 c4 dxc4 Nf3 Nf6
d4 d5 c4 dxc4 Nf3 Nf6 Nc3
d4 d5 c4 dxc4 Nf3 Nf6 Qa4+
d4 d5 c4 dxc4 Nf3 Nf6 e3
d4 d5 c4 dxc4 Nf3 a6
d4 d5 c4 dxc4 Nf3 a6 Nc3
d4 d5 c4 dxc4 Nf3 a6 a4
d4 d5 c4 dxc4 Nf3 a6 e3
d4 d5 c4 dxc4 Nf3 a6 e4
d4 d5 c4 dxc4 Nf3 c5
d4 d5 c4 dxc4 Nf3 c5 Nc3
d4 d5 c4 dxc4 Nf3 c5 Qa4+
d4 d5 c4 dxc4 Nf3 c5 d5
d4 d5 c4 dxc4 Nf3 c5 e3
d4 d5 c4 dxc4 Nf3 c5 e4
d4 d5 c4 dxc4 Nf3 c6
d4 d5 c4 dxc4 Nf3 c6 Nc3
d4 d5 c4 dxc4 Nf3 c6 a4
d4 d5 c4 dxc4 Nf3 c6 e3
d4 d5 c4 dxc4 Nf3 c6 e4
d4 d5 c4 dxc4 Nf3 c6 g3
d4 d5 c4 dxc4 Nf3 e6
d4 d5 c4 dxc4 Nf3 e6 Nc3
d4 d5 c4 dxc4 Nf3 e6 Qa4+
d4 d5 c4 dxc4 Nf3 e6 e3
d4 d5 c4 dxc4 Nf3 e6 e4
d4 d5 c4 dxc4 Nf3 e6 g3
d4 d5 c4 dxc4 e3
d4 d5 c4 dxc4 e3 Nf6
d4 d5 c4 dxc4 e3 Nf6 Bxc4
d4 d5 c4 dxc4 e3 Nf6 Nf3
d4 d5 c4 dxc4 e3 a6
d4 d5 c4 dxc4 e3 a6 Bxc4
d4 d5 c4 dxc4 e3 a6 Nf3
d4 d5 c4 dxc4 e3 c5
d4 d5 c4 dxc4 e3 c5 Bxc4
d4 d5 c4 dxc4 e3 c5 Nf3
d4 d5 c4 dxc4 e3 c5 d5
d4 d5 c4 dxc4 e3 e5
d4 d5 c4 dxc4 e3 e5 Bxc4
d4 d5 c4 dxc4 e3 e5 Nf3
d4 d5 c4 dxc4 e3 e6
d4 d5 c4 dxc4 e3 e6 Bxc4
d4 d5 c4 dxc4 e3 e6 Nf3
d4 d5 c4 dxc4 e4
d4 d5 c4 dxc4 e4 Nc6
d4 d5 c4 dxc4 e4 Nc6 Be3
d4 d5 c4 dxc4 e4 Nc6 Nf3
d4 d5 c4 dxc4 e4 Nc6 d5
d4 d5 c4 dxc4 e4 Nf6
d4 d5 c4 dxc4 e4 Nf6 Nc3
d4 d5 c4 dxc4 e4 Nf6 e5
d4 d5 c4 dxc4 e4 b5
d4 d5 c4 dxc4 e4 b5 Nc3
d4 d5 c4 dxc4 e4 b5 a4
d4 d5 c4 dxc4 e4 c5
d4 d5 c4 dxc4 e4 c5 Nf3
d4 d5 c4 dxc4 e4 c5 d5
d4 d5 c4 dxc4 e4 e5
d4 d5 c4 dxc4 e4 e5 Nf3
d4 d5 c4 dxc4 e4 e5 d5
d4 d5 c4 e6
d4 d5 c4 e6 Nc3
d4 d5 c4 e6 Nc3 Bb4
d4 d5 c4 e6 Nc3 Bb4 Nf3
d4 d5 c4 e6 Nc3 Bb4 Qa4+
d4 d5 c4 e6 Nc3 Bb4 a3
d4 d5 c4 e6 Nc3 Bb4 cxd5
d4 d5 c4 e6 Nc3 Bb4 e3
d4 d5 c4 e6 Nc3 Be7
d4 d5 c4 e6 Nc3 Be7 Bf4
d4 d5 c4 e6 Nc3 Be7 Nf3
d4 d5 c4 e6 Nc3 Be7 cxd5
d4 d5 c4 e6 Nc3 Nf6
d4 d5 c4 e6 Nc3 Nf6 Bg5
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 O-O
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 O-O Qc2
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 O-O e3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 h6
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 h6 Bh4
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 h6 Bxf6
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Rc1
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bxf6
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 e3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 Be7
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 Be7 Nf3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 Be7 cxd5
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3
d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 cxd5
d4 d5 c4 e6 Nc3 Nf6 Nf3
d4 d5 c4 e6 Nc3 Nf6 cxd5
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 Nf3
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 Nf3 Nxc3
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 Nf3 c5
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 Nf3 c5 e3
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 Nf3 c5 e4
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 e4
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 e4 Nxc3
d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 e4 Nxc3 bxc3
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 Qc2
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 Qc2
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3
d4 d5 c4 e6 Nc3 c5
d4 d5 c4 e6 Nc3 c5 Nf3
d4 d5 c4 e6 Nc3 c5 cxd5
d4 d5 c4 e6 Nc3 c5 e3
d4 d5 c4 e6 Nc3 c6
d4 d5 c4 e6 Nc3 c6 Nf3
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 dxc4
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 dxc4 a4
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 dxc4 e4
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 h6
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 h6 Bh4
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 Bg5 h6 Bxf6
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 Nbd7
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 Nbd7 Bd3
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 Nbd7 Qc2
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 a6
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 a6 Qc2
d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 a6 b3
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4 e3
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4 e4
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 e3
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 e3 b5
d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 e3 b5 a4
d4 d5 c4 e6 Nc3 c6 cxd5
d4 d5 c4 e6 Nc3 c6 e3
d4 d5 c4 e6 Nc3 c6 e3 Nf6
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 Nbd7
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 Nbd7 Bd3
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 Nbd7 Qc2
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 a6
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 a6 Qc2
d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 a6 b3
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Bb4
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Bb4 Bb2
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Bb4 Bd2
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Nbd7
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Nbd7 Bb2
d4 d5 c4 e6 Nc3 c6 e3 Nf6 b3 Nbd7 Bd3
d4 d5 c4 e6 Nc3 c6 e3 f5
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Bd6
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Bd6 Nge2
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Bd6 Qc2
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Nf6
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Nf6 Nge2
d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Nf6 Qc2
d4 d5 c4 e6 Nc3 c6 e3 f5 Nf3
d4 d5 c4 e6 Nc3 c6 e3 f5 Nf3 Bd6
d4 d5 c4 e6 Nc3 c6 e3 f5 Nf3 Nf6
d4 d5 c4 e6 Nc3 c6 e3 f5 Nf3 Nf6 Bd3
d4 d5 c4 e6 Nc3 c6 e3 f5 Nf3 Nf6 Be2
d4 d5 c4 e6 Nc3 c6 e4
d4 d5 c4 e6 Nf3
d4 d5 c4 e6 Nf3 Nf6
d4 d5 c4 e6 Nf3 Nf6 Bg5
d4 d5 c4 e6 Nf3 Nf6 Nc3
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O a3
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 c6
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 c6 e3
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 O-O
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 O-O Qc2
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 O-O e3
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 h6
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 h6 Bh4
d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 h6 Bxf6
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 dxc4
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 dxc4 a4
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 dxc4 e4
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 h6
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 h6 Bh4
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 Bg5 h6 Bxf6
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 Nbd7
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 Nbd7 Bd3
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 Nbd7 Qc2
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 a6
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 a6 Qc2
d4 d5 c4 e6 Nf3 Nf6 Nc3 c6 e3 a6 b3
d4 d5 c4 e6 Nf3 Nf6 cxd5
d4 d5 c4 e6 Nf3 Nf6 e3
d4 d5 c4 e6 Nf3 Nf6 g3
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Bd6
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Bd6 Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Bd6 Nc3
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Be7
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Be7 Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Bd2 Be7 Qc2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 O-O
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 O-O Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 O-O Qc2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 dxc4
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 dxc4 Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 Bb4+ Nbd2 dxc4 Qc2
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 Qa4
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6 Ne5
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6 O-O
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+ Nbd7
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+ Nbd7 Bg2
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+ Nbd7 Qxc4
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+ c6
d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Qa4+ c6 Qxc4
d4 d5 c4 e6 Nf3 a6
d4 d5 c4 e6 Nf3 a6 Bg5
d4 d5 c4 e6 Nf3 a6 Nbd2
d4 d5 c4 e6 Nf3 a6 cxd5
d4 d5 c4 e6 Nf3 a6 e3
d4 d5 c4 e6 Nf3 a6 g3
d4 d5 c4 e6 Nf3 c5
d4 d5 c4 e6 Nf3 c5 Nc3
d4 d5 c4 e6 Nf3 c5 cxd5
d4 d5 c4 e6 Nf3 c5 e3
d4 d5 c4 e6 Nf3 c5 g3
d4 d5 c4 e6 Nf3 c6
d4 d5 c4 e6 Nf3 c6 Nbd2
d4 d5 c4 e6 Nf3 c6 Nc3
d4 d5 c4 e6 Nf3 c6 Qc2
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 Nbd7
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 Nbd7 cxd5
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 Nbd7 e3
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 h6
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 h6 Bh4
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 Bg5 h6 Bxf6
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3 Nbd7
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3 Nbd7 Bg2
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3 Nbd7 Nbd2
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3 dxc4
d4 d5 c4 e6 Nf3 c6 Qc2 Nf6 g3 dxc4 Qxc4
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 Nf6
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 Nf6 Bg5
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 Nf6 g3
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 b5
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 b5 Qb3
d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 b5 Qc2
d4 d5 c4 e6 Nf3 c6 e3
d4 d5 c4 e6 Nf3 c6 e3 Nf6
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3 Nbd7
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3 Nbd7 O-O
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3 Nbd7 b3
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3 dxc4
d4 d5 c4 e6 Nf3 c6 e3 Nf6 Bd3 dxc4 Bxc4
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 Nbd7
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 Nbd7 Bb2
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 Nbd7 Bd3
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 c5
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 c5 Bb2
d4 d5 c4 e6 Nf3 c6 e3 Nf6 b3 c5 cxd5
d4 d5 c4 e6 Nf3 c6 e3 f5
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Bd6
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Bd6 O-O
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Bd6 b3
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Nf6
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Nf6 O-O
d4 d5 c4 e6 Nf3 c6 e3 f5 Bd3 Nf6 Qc2
d4 d5 c4 e6 Nf3 c6 e3 f5 Be2
d4 d5 c4 e6 Nf3 c6 e3 f5 Be2 Bd6
d4 d5 c4 e6 Nf3 c6 e3 f5 Be2 Nf6
d4 d5 c4 e6 Nf3 c6 e3 f5 Be2 Nf6 O-O
d4 d5 c4 e6 Nf3 c6 g3
d4 d5 c4 e6 Nf3 dxc4
d4 d5 c4 e6 Nf3 dxc4 Nc3
d4 d5 c4 e6 Nf3 dxc4 Qa4+
d4 d5 c4 e6 Nf3 dxc4 e3
d4 d5 c4 e6 Nf3 dxc4 e4
d4 d5 c4 e6 Nf3 dxc4 g3
d4 d5 c4 e6 g3
d4 d5 c4 e6 g3 Bb4+
d4 d5 c4 e6 g3 Nf6
d4 d5 c4 e6 g3 Nf6 Bg2
d4 d5 c4 e6 g3 Nf6 Nf3
d4 d5 c4 e6 g3 c5
d4 d5 c4 e6 g3 c5 Bg2
d4 d5 c4 e6 g3 c5 Nf3
d4 d5 c4 e6 g3 c5 cxd5
d4 d5 c4 e6 g3 c6
d4 d5 c4 e6 g3 c6 Bg2
d4 d5 c4 e6 g3 c6 Nd2
d4 d5 c4 e6 g3 c6 Nf3
d4 d5 c4 e6 g3 c6 Qc2
d4 d5 c4 e6 g3 dxc4
d4 d5 c4 e6 g3 dxc4 Bg2
d4 d5 c4 e6 g3 dxc4 Nf3
d4 d5 c4 e6 g3 dxc4 Qa4+
d4 d6
d4 d6 Nf3
d4 d6 Nf3 Bg4
d4 d6 Nf3 Bg4 Nbd2
d4 d6 Nf3 Bg4 Nbd2 Nd7
d4 d6 Nf3 Bg4 Nbd2 Nf6
d4 d6 Nf3 Bg4 Nbd2 c6
d4 d6 Nf3 Bg4 Nbd2 e6
d4 d6 Nf3 Bg4 Nbd2 g6
d4 d6 Nf3 Bg4 c4
d4 d6 Nf3 Bg4 c4 Bxf3
d4 d6 Nf3 Bg4 c4 Nd7
d4 d6 Nf3 Bg4 c4 Nf6
d4 d6 Nf3 Bg4 c4 c6
d4 d6 Nf3 Bg4 c4 g6
d4 d6 Nf3 Bg4 e3
d4 d6 Nf3 Bg4 e3 Nd7
d4 d6 Nf3 Bg4 e3 Nf6
d4 d6 Nf3 Bg4 e3 c6
d4 d6 Nf3 Bg4 e3 e6
d4 d6 Nf3 Bg4 e3 g6
d4 d6 Nf3 Bg4 e4
d4 d6 Nf3 Bg4 e4 Nd7
d4 d6 Nf3 Bg4 e4 Nf6
d4 d6 Nf3 Bg4 e4 c6
d4 d6 Nf3 Bg4 e4 e6
d4 d6 Nf3 Bg4 e4 g6
d4 d6 Nf3 Bg4 g3
d4 d6 Nf3 Bg4 g3 Bxf3
d4 d6 Nf3 Bg4 g3 Nd7
d4 d6 Nf3 Bg4 g3 Nf6
d4 d6 Nf3 Bg4 g3 Qc8
d4 d6 Nf3 Bg4 g3 c6
d4 d6 Nf3 Nd7
d4 d6 Nf3 Nd7 Bf4
d4 d6 Nf3 Nd7 Bg5
d4 d6 Nf3 Nd7 c4
d4 d6 Nf3 Nd7 c4 Ngf6
d4 d6 Nf3 Nd7 c4 c5
d4 d6 Nf3 Nd7 c4 c6
d4 d6 Nf3 Nd7 c4 e5
d4 d6 Nf3 Nd7 c4 g6
d4 d6 Nf3 Nd7 e4
d4 d6 Nf3 Nd7 e4 Ngf6
d4 d6 Nf3 Nd7 e4 c6
d4 d6 Nf3 Nd7 e4 e5
d4 d6 Nf3 Nd7 e4 e6
d4 d6 Nf3 Nd7 e4 g6
d4 d6 Nf3 Nd7 g3
d4 d6 Nf3 Nd7 g3 Ngf6
d4 d6 Nf3 Nd7 g3 c6
d4 d6 Nf3 Nd7 g3 e5
d4 d6 Nf3 Nd7 g3 g6
d4 d6 Nf3 Nf6
d4 d6 Nf3 Nf6 Bf4
d4 d6 Nf3 Nf6 Bf4 Bg4
d4 d6 Nf3 Nf6 Bf4 Nbd7
d4 d6 Nf3 Nf6 Bf4 Nh5
d4 d6 Nf3 Nf6 Bf4 c5
d4 d6 Nf3 Nf6 Bf4 g6
d4 d6 Nf3 Nf6 Bg5
d4 d6 Nf3 Nf6 Bg5 Bg4
d4 d6 Nf3 Nf6 Bg5 Nbd7
d4 d6 Nf3 Nf6 Bg5 Ne4
d4 d6 Nf3 Nf6 Bg5 g6
d4 d6 Nf3 Nf6 Bg5 h6
d4 d6 Nf3 Nf6 Nc3
d4 d6 Nf3 Nf6 Nc3 Bf5
d4 d6 Nf3 Nf6 Nc3 Bg4
d4 d6 Nf3 Nf6 Nc3 Nbd7
d4 d6 Nf3 Nf6 Nc3 d5
d4 d6 Nf3 Nf6 Nc3 g6
d4 d6 Nf3 Nf6 c4
d4 d6 Nf3 Nf6 c4 Bf5
d4 d6 Nf3 Nf6 c4 Bg4
d4 d6 Nf3 Nf6 c4 Nbd7
d4 d6 Nf3 Nf6 c4 c6
d4 d6 Nf3 Nf6 c4 g6
d4 d6 Nf3 Nf6 g3
d4 d6 Nf3 Nf6 g3 Bg4
d4 d6 Nf3 Nf6 g3 Nbd7
d4 d6 Nf3 Nf6 g3 c5
d4 d6 Nf3 Nf6 g3 c6
d4 d6 Nf3 Nf6 g3 g6
d4 d6 Nf3 f5
d4 d6 Nf3 f5 Bf4
d4 d6 Nf3 f5 Nc3
d4 d6 Nf3 f5 Nc3 Nf6
d4 d6 Nf3 f5 Nc3 d5
d4 d6 Nf3 f5 Nc3 g6
d4 d6 Nf3 f5 b3
d4 d6 Nf3 f5 b3 Nf6
d4 d6 Nf3 f5 b3 e6
d4 d6 Nf3 f5 b3 g6
d4 d6 Nf3 f5 c4
d4 d6 Nf3 f5 c4 Nf6
d4 d6 Nf3 f5 c4 g6
d4 d6 Nf3 f5 g3
d4 d6 Nf3 f5 g3 Nf6
d4 d6 Nf3 f5 g3 g6
d4 d6 Nf3 g6
d4 d6 Nf3 g6 Bf4
d4 d6 Nf3 g6 Bf4 Bg7
d4 d6 Nf3 g6 Bf4 Nf6
d4 d6 Nf3 g6 c3
d4 d6 Nf3 g6 c3 Bg7
d4 d6 Nf3 g6 c3 Nf6
d4 d6 Nf3 g6 c4
d4 d6 Nf3 g6 c4 Bg7
d4 d6 Nf3 g6 c4 Nd7
d4 d6 Nf3 g6 c4 Nf6
d4 d6 Nf3 g6 c4 f5
d4 d6 Nf3 g6 e4
d4 d6 Nf3 g6 e4 Bg7
d4 d6 Nf3 g6 e4 Nf6
d4 d6 Nf3 g6 g3
d4 d6 Nf3 g6 g3 Bg7
d4 d6 Nf3 g6 g3 Nf6
d4 d6 Nf3 g6 g3 f5
d4 d6 c4
d4 d6 c4 Nd7
d4 d6 c4 Nd7 Nc3
d4 d6 c4 Nd7 Nc3 Ngf6
d4 d6 c4 Nd7 Nc3 c5
d4 d6 c4 Nd7 Nc3 c6
d4 d6 c4 Nd7 Nc3 e5
d4 d6 c4 Nd7 Nc3 g6
d4 d6 c4 Nd7 Nf3
d4 d6 c4 Nd7 e4
d4 d6 c4 Nd7 e4 Ngf6
d4 d6 c4 Nd7 e4 c5
d4 d6 c4 Nd7 e4 c6
d4 d6 c4 Nd7 e4 e5
d4 d6 c4 Nd7 e4 g6
d4 d6 c4 Nd7 g3
d4 d6 c4 Nf6
d4 d6 c4 Nf6 Nc3
d4 d6 c4 Nf6 Nc3 Bf5
d4 d6 c4 Nf6 Nc3 Nbd7
d4 d6 c4 Nf6 Nc3 c6
d4 d6 c4 Nf6 Nc3 e5
d4 d6 c4 Nf6 Nc3 g6
d4 d6 c4 Nf6 Nf3
d4 d6 c4 Nf6 Nf3 Bf5
d4 d6 c4 Nf6 Nf3 Bg4
d4 d6 c4 Nf6 Nf3 Nbd7
d4 d6 c4 Nf6 Nf3 c6
d4 d6 c4 Nf6 Nf3 g6
d4 d6 c4 Nf6 g3
d4 d6 c4 Nf6 g3 Nbd7
d4 d6 c4 Nf6 g3 c6
d4 d6 c4 Nf6 g3 e5
d4 d6 c4 Nf6 g3 g6
d4 d6 c4 e5
d4 d6 c4 e5 Nc3
d4 d6 c4 e5 Nc3 Nc6
d4 d6 c4 e5 Nc3 Nd7
d4 d6 c4 e5 Nc3 Nf6
d4 d6 c4 e5 Nc3 exd4
d4 d6 c4 e5 Nc3 g6
d4 d6 c4 e5 Nf3
d4 d6 c4 e5 Nf3 Nc6
d4 d6 c4 e5 Nf3 Nd7
d4 d6 c4 e5 Nf3 e4
d4 d6 c4 e5 Nf3 exd4
d4 d6 c4 e5 d5
d4 d6 c4 e5 d5 Be7
d4 d6 c4 e5 d5 Nf6
d4 d6 c4 e5 d5 a5
d4 d6 c4 e5 d5 f5
d4 d6 c4 e5 d5 g6
d4 d6 c4 e5 dxe5
d4 d6 c4 e5 dxe5 Nc6
d4 d6 c4 e5 dxe5 dxe5
d4 d6 c4 e5 e3
d4 d6 c4 e5 e3 Be7
d4 d6 c4 e5 e3 Nc6
d4 d6 c4 e5 e3 Nd7
d4 d6 c4 e5 e3 Nf6
d4 d6 c4 e5 e3 g6
d4 d6 c4 f5
d4 d6 c4 f5 Nc3
d4 d6 c4 f5 Nc3 Nf6
d4 d6 c4 f5 Nc3 g6
d4 d6 c4 f5 Nf3
d4 d6 c4 f5 Nf3 Nf6
d4 d6 c4 f5 Nf3 g6
d4 d6 c4 f5 g3
d4 d6 c4 f5 g3 Nf6
d4 d6 c4 f5 g3 g6
d4 d6 c4 g6
d4 d6 c4 g6 Nc3
d4 d6 c4 g6 Nc3 Bg7
d4 d6 c4 g6 Nc3 Nd7
d4 d6 c4 g6 Nc3 Nf6
d4 d6 c4 g6 Nc3 e5
d4 d6 c4 g6 Nf3
d4 d6 c4 g6 Nf3 Bg7
d4 d6 c4 g6 Nf3 Nd7
d4 d6 c4 g6 Nf3 Nf6
d4 d6 c4 g6 Nf3 f5
d4 d6 c4 g6 e4
d4 d6 c4 g6 e4 Bg7
d4 d6 c4 g6 e4 Nd7
d4 d6 c4 g6 e4 Nf6
d4 d6 c4 g6 e4 e5
d4 d6 c4 g6 g3
d4 d6 c4 g6 g3 Bg7
d4 d6 e4
d4 d6 e4 Nf6
d4 d6 e4 Nf6 Bd3
d4 d6 e4 Nf6 Bd3 Nc6
d4 d6 e4 Nf6 Bd3 c5
d4 d6 e4 Nf6 Bd3 e5
d4 d6 e4 Nf6 Bd3 g6
d4 d6 e4 Nf6 Nc3
d4 d6 e4 Nf6 Nc3 Nbd7
d4 d6 e4 Nf6 Nc3 c6
d4 d6 e4 Nf6 Nc3 e5
d4 d6 e4 Nf6 Nc3 g6
d4 d6 e4 Nf6 f3
d4 d6 e4 Nf6 f3 Nbd7
d4 d6 e4 Nf6 f3 c5
d4 d6 e4 Nf6 f3 d5
d4 d6 e4 Nf6 f3 e5
d4 d6 e4 Nf6 f3 g6
d4 d6 e4 e5
d4 d6 e4 e5 Nc3
d4 d6 e4 e5 Ne2
d4 d6 e4 e5 Nf3
d4 d6 e4 e5 Nf3 Nc6
d4 d6 e4 e5 Nf3 Nd7
d4 d6 e4 e5 Nf3 Nf6
d4 d6 e4 e5 Nf3 Qe7
d4 d6 e4 e5 Nf3 exd4
d4 d6 e4 e5 c3
d4 d6 e4 e5 dxe5
d4 d6 e4 e5 dxe5 dxe5
d4 d6 e4 g6
d4 d6 e4 g6 Nc3
d4 d6 e4 g6 Nc3 Bg7
d4 d6 e4 g6 Nc3 Nf6
d4 d6 e4 g6 Nc3 a6
d4 d6 e4 g6 Nc3 c6
d4 d6 e4 g6 Nf3
d4 d6 e4 g6 Nf3 Bg7
d4 d6 e4 g6 Nf3 Nf6
d4 d6 e4 g6 c3
d4 d6 e4 g6 c3 Bg7
d4 d6 e4 g6 c3 Nf6
d4 d6 e4 g6 c4
d4 d6 e4 g6 c4 Bg7
d4 d6 e4 g6 c4 Nd7
d4 d6 e4 g6 c4 Nf6
d4 d6 e4 g6 c4 e5
d4 d6 e4 g6 f4
d4 d6 e4 g6 f4 Bg7
d4 d6 e4 g6 f4 Nf6
d4 d6 e4 g6 f4 c5
d4 d6 e4 g6 f4 c6
d4 d6 e4 g6 f4 d5
d4 d6 g3
d4 d6 g3 Nd7
d4 d6 g3 Nd7 Bg2
d4 d6 g3 Nd7 Bg2 e5
d4 d6 g3 Nd7 Bg2 g6
d4 d6 g3 Nd7 Nf3
d4 d6 g3 Nd7 c4
d4 d6 g3 Nd7 e4
d4 d6 g3 Nf6
d4 d6 g3 Nf6 Bg2
d4 d6 g3 Nf6 Bg2 Nbd7
d4 d6 g3 Nf6 Bg2 c5
d4 d6 g3 Nf6 Bg2 c6
d4 d6 g3 Nf6 Bg2 e5
d4 d6 g3 Nf6 Bg2 g6
d4 d6 g3 Nf6 Nf3
d4 d6 g3 Nf6 Nf3 Bg4
d4 d6 g3 Nf6 Nf3 Nbd7
d4 d6 g3 Nf6 Nf3 c5
d4 d6 g3 Nf6 Nf3 c6
d4 d6 g3 Nf6 Nf3 g6
d4 d6 g3 e5
d4 d6 g3 e5 Bg2
d4 d6 g3 e5 Bg2 Be7
d4 d6 g3 e5 Bg2 Nc6
d4 d6 g3 e5 Bg2 Nd7
d4 d6 g3 e5 Bg2 c6
d4 d6 g3 e5 Bg2 exd4
d4 d6 g3 e5 Nf3
d4 d6 g3 e5 c3
d4 d6 g3 e5 dxe5
d4 d6 g3 e5 dxe5 dxe5
d4 d6 g3 f5
d4 d6 g3 f5 Bg2
d4 d6 g3 f5 Bg2 Nf6
d4 d6 g3 f5 Bg2 c6
d4 d6 g3 f5 Bg2 g6
d4 d6 g3 f5 Nf3
d4 d6 g3 f5 Nf3 Nf6
d4 d6 g3 f5 Nf3 g6
d4 d6 g3 g6
d4 d6 g3 g6 Bg2
d4 d6 g3 g6 Bg2 Bg7
d4 d6 g3 g6 Bg2 Nf6
d4 d6 g3 g6 Nf3
d4 d6 g3 g6 Nf3 Bg7
d4 d6 g3 g6 Nf3 Nf6
d4 d6 g3 g6 Nf3 f5
d4 e6
d4 e6 Bf4
d4 e6 Bf4 Nf6
d4 e6 Bf4 Nf6 Nc3
d4 e6 Bf4 Nf6 Nf3
d4 e6 Bf4 Nf6 Nf3 Be7
d4 e6 Bf4 Nf6 Nf3 Be7 Nbd2
d4 e6 Bf4 Nf6 Nf3 Be7 c3
d4 e6 Bf4 Nf6 Nf3 Be7 c4
d4 e6 Bf4 Nf6 Nf3 Be7 e3
d4 e6 Bf4 Nf6 Nf3 Be7 h3
d4 e6 Bf4 Nf6 Nf3 b6
d4 e6 Bf4 Nf6 Nf3 b6 Nbd2
d4 e6 Bf4 Nf6 Nf3 b6 e3
d4 e6 Bf4 Nf6 Nf3 b6 h3
d4 e6 Bf4 Nf6 Nf3 c5
d4 e6 Bf4 Nf6 Nf3 c5 c3
d4 e6 Bf4 Nf6 Nf3 c5 e3
d4 e6 Bf4 Nf6 Nf3 d5
d4 e6 Bf4 Nf6 Nf3 d5 Nbd2
d4 e6 Bf4 Nf6 Nf3 d5 c3
d4 e6 Bf4 Nf6 Nf3 d5 e3
d4 e6 Bf4 Nf6 e3
d4 e6 Bf4 Nf6 e3 Be7
d4 e6 Bf4 Nf6 e3 Be7 Bd3
d4 e6 Bf4 Nf6 e3 Be7 Nd2
d4 e6 Bf4 Nf6 e3 Be7 Nf3
d4 e6 Bf4 Nf6 e3 Be7 c4
d4 e6 Bf4 Nf6 e3 Be7 h3
d4 e6 Bf4 Nf6 e3 b6
d4 e6 Bf4 Nf6 e3 b6 Bd3
d4 e6 Bf4 Nf6 e3 b6 Nd2
d4 e6 Bf4 Nf6 e3 b6 Nf3
d4 e6 Bf4 Nf6 e3 b6 Qf3
d4 e6 Bf4 Nf6 e3 b6 h3
d4 e6 Bf4 Nf6 e3 c5
d4 e6 Bf4 Nf6 e3 c5 Nc3
d4 e6 Bf4 Nf6 e3 c5 Nd2
d4 e6 Bf4 Nf6 e3 c5 Nf3
d4 e6 Bf4 Nf6 e3 c5 c3
d4 e6 Bf4 Nf6 e3 d5
d4 e6 Bf4 Nf6 e3 d5 Bd3
d4 e6 Bf4 Nf6 e3 d5 Nd2
d4 e6 Bf4 Nf6 e3 d5 Nf3
d4 e6 Bf4 Nf6 e3 d5 c3
d4 e6 Bf4 Nf6 e3 d5 c4
d4 e6 Bf4 b6
d4 e6 Bf4 b6 Nf3
d4 e6 Bf4 b6 e3
d4 e6 Bf4 b6 e3 Bb7
d4 e6 Bf4 b6 e4
d4 e6 Bf4 c5
d4 e6 Bf4 c5 c3
d4 e6 Bf4 c5 e3
d4 e6 Bf4 c5 e3 Nc6
d4 e6 Bf4 c5 e3 Nf6
d4 e6 Bf4 c5 e3 Qb6
d4 e6 Bf4 c5 e3 cxd4
d4 e6 Bf4 c5 e3 d5
d4 e6 Bf4 d5
d4 e6 Bf4 d5 Nc3
d4 e6 Bf4 d5 Nf3
d4 e6 Bf4 d5 Nf3 Bd6
d4 e6 Bf4 d5 Nf3 Nf6
d4 e6 Bf4 d5 Nf3 c5
d4 e6 Bf4 d5 Nf3 c6
d4 e6 Bf4 d5 Nf3 f5
d4 e6 Bf4 d5 c3
d4 e6 Bf4 d5 e3
d4 e6 Bf4 d5 e3 Bd6
d4 e6 Bf4 d5 e3 Nf6
d4 e6 Bf4 d5 e3 c5
d4 e6 Bf4 d5 e3 f5
d4 e6 Bf4 f5
d4 e6 Bf4 f5 Nf3
d4 e6 Bf4 f5 e3
d4 e6 Bf4 f5 e3 Nf6
d4 e6 Bf4 f5 g4
d4 e6 Nf3
d4 e6 Nf3 Nf6
d4 e6 Nf3 Nf6 Bf4
d4 e6 Nf3 Nf6 Bf4 Be7
d4 e6 Nf3 Nf6 Bf4 Be7 Nbd2
d4 e6 Nf3 Nf6 Bf4 Be7 c3
d4 e6 Nf3 Nf6 Bf4 Be7 c4
d4 e6 Nf3 Nf6 Bf4 Be7 e3
d4 e6 Nf3 Nf6 Bf4 Be7 h3
d4 e6 Nf3 Nf6 Bf4 b6
d4 e6 Nf3 Nf6 Bf4 b6 Nbd2
d4 e6 Nf3 Nf6 Bf4 b6 e3
d4 e6 Nf3 Nf6 Bf4 b6 h3
d4 e6 Nf3 Nf6 Bf4 c5
d4 e6 Nf3 Nf6 Bf4 c5 c3
d4 e6 Nf3 Nf6 Bf4 c5 e3
d4 e6 Nf3 Nf6 Bf4 d5
d4 e6 Nf3 Nf6 Bf4 d5 Nbd2
d4 e6 Nf3 Nf6 Bf4 d5 c3
d4 e6 Nf3 Nf6 Bf4 d5 e3
d4 e6 Nf3 Nf6 Bg5
d4 e6 Nf3 Nf6 Bg5 Be7
d4 e6 Nf3 Nf6 Bg5 Be7 Nbd2
d4 e6 Nf3 Nf6 Bg5 Be7 c4
d4 e6 Nf3 Nf6 Bg5 Be7 e3
d4 e6 Nf3 Nf6 Bg5 b6
d4 e6 Nf3 Nf6 Bg5 b6 Nbd2
d4 e6 Nf3 Nf6 Bg5 b6 c4
d4 e6 Nf3 Nf6 Bg5 b6 e3
d4 e6 Nf3 Nf6 Bg5 b6 e4
d4 e6 Nf3 Nf6 Bg5 b6 g3
d4 e6 Nf3 Nf6 Bg5 c5
d4 e6 Nf3 Nf6 Bg5 c5 Bxf6
d4 e6 Nf3 Nf6 Bg5 c5 Nc3
d4 e6 Nf3 Nf6 Bg5 c5 c3
d4 e6 Nf3 Nf6 Bg5 c5 d5
d4 e6 Nf3 Nf6 Bg5 c5 e3
d4 e6 Nf3 Nf6 Bg5 d5
d4 e6 Nf3 Nf6 Bg5 d5 Nbd2
d4 e6 Nf3 Nf6 Bg5 d5 c3
d4 e6 Nf3 Nf6 Bg5 d5 c4
d4 e6 Nf3 Nf6 Bg5 d5 e3
d4 e6 Nf3 Nf6 Bg5 h6
d4 e6 Nf3 Nf6 Bg5 h6 Bf4
d4 e6 Nf3 Nf6 Bg5 h6 Bh4
d4 e6 Nf3 Nf6 Bg5 h6 Bxf6
d4 e6 Nf3 Nf6 c4
d4 e6 Nf3 Nf6 c4 Bb4+
d4 e6 Nf3 Nf6 c4 Bb4+ Bd2
d4 e6 Nf3 Nf6 c4 Bb4+ Nbd2
d4 e6 Nf3 Nf6 c4 Bb4+ Nc3
d4 e6 Nf3 Nf6 c4 b6
d4 e6 Nf3 Nf6 c4 b6 Bf4
d4 e6 Nf3 Nf6 c4 b6 Nc3
d4 e6 Nf3 Nf6 c4 b6 a3
d4 e6 Nf3 Nf6 c4 b6 e3
d4 e6 Nf3 Nf6 c4 b6 g3
d4 e6 Nf3 Nf6 c4 c5
d4 e6 Nf3 Nf6 c4 c5 Nc3
d4 e6 Nf3 Nf6 c4 c5 d5
d4 e6 Nf3 Nf6 c4 c5 e3
d4 e6 Nf3 Nf6 c4 c5 g3
d4 e6 Nf3 Nf6 c4 d5
d4 e6 Nf3 Nf6 c4 d5 Bg5
d4 e6 Nf3 Nf6 c4 d5 Nc3
d4 e6 Nf3 Nf6 c4 d5 cxd5
d4 e6 Nf3 Nf6 c4 d5 e3
d4 e6 Nf3 Nf6 c4 d5 g3
d4 e6 Nf3 Nf6 e3
d4 e6 Nf3 Nf6 e3 b6
d4 e6 Nf3 Nf6 e3 b6 Bd3
d4 e6 Nf3 Nf6 e3 b6 Be2
d4 e6 Nf3 Nf6 e3 b6 Nbd2
d4 e6 Nf3 Nf6 e3 b6 b3
d4 e6 Nf3 Nf6 e3 b6 c4
d4 e6 Nf3 Nf6 e3 c5
d4 e6 Nf3 Nf6 e3 c5 Bd3
d4 e6 Nf3 Nf6 e3 c5 Be2
d4 e6 Nf3 Nf6 e3 c5 Nbd2
d4 e6 Nf3 Nf6 e3 c5 c3
d4 e6 Nf3 Nf6 e3 c5 c4
d4 e6 Nf3 Nf6 e3 d5
d4 e6 Nf3 Nf6 e3 d5 Bd3
d4 e6 Nf3 Nf6 e3 d5 Be2
d4 e6 Nf3 Nf6 e3 d5 Nbd2
d4 e6 Nf3 Nf6 e3 d5 b3
d4 e6 Nf3 Nf6 e3 d5 c4
d4 e6 Nf3 Nf6 g3
d4 e6 Nf3 Nf6 g3 b5
d4 e6 Nf3 Nf6 g3 b5 Bg2
d4 e6 Nf3 Nf6 g3 b5 Bg5
d4 e6 Nf3 Nf6 g3 b5 Qd3
d4 e6 Nf3 Nf6 g3 b5 a4
d4 e6 Nf3 Nf6 g3 b5 e3
d4 e6 Nf3 Nf6 g3 b6
d4 e6 Nf3 Nf6 g3 b6 Bg2
d4 e6 Nf3 Nf6 g3 b6 c4
d4 e6 Nf3 Nf6 g3 c5
d4 e6 Nf3 Nf6 g3 c5 Bg2
d4 e6 Nf3 Nf6 g3 c5 c3
d4 e6 Nf3 Nf6 g3 c5 c4
d4 e6 Nf3 Nf6 g3 d5
d4 e6 Nf3 Nf6 g3 d5 Bg2
d4 e6 Nf3 Nf6 g3 d5 c4
d4 e6 Nf3 b6
d4 e6 Nf3 b6 Bf4
d4 e6 Nf3 b6 Bf4 Ba6
d4 e6 Nf3 b6 Bf4 Bb7
d4 e6 Nf3 b6 Bf4 Bb7 Nbd2
d4 e6 Nf3 b6 Bf4 Bb7 e3
d4 e6 Nf3 b6 c4
d4 e6 Nf3 b6 c4 Bb7
d4 e6 Nf3 b6 c4 Bb7 Bf4
d4 e6 Nf3 b6 c4 Bb7 Nc3
d4 e6 Nf3 b6 c4 Bb7 a3
d4 e6 Nf3 b6 c4 Bb7 e3
d4 e6 Nf3 b6 c4 Bb7 g3
d4 e6 Nf3 b6 c4 Nf6
d4 e6 Nf3 b6 c4 Nf6 Bf4
d4 e6 Nf3 b6 c4 Nf6 Nc3
d4 e6 Nf3 b6 c4 Nf6 a3
d4 e6 Nf3 b6 c4 Nf6 e3
d4 e6 Nf3 b6 c4 Nf6 g3
d4 e6 Nf3 b6 e3
d4 e6 Nf3 b6 e4
d4 e6 Nf3 b6 e4 Bb7
d4 e6 Nf3 b6 e4 Bb7 Bd3
d4 e6 Nf3 b6 e4 Bb7 Nbd2
d4 e6 Nf3 b6 e4 Bb7 Nc3
d4 e6 Nf3 b6 e4 d5
d4 e6 Nf3 b6 e4 d5 Bd3
d4 e6 Nf3 b6 e4 d5 Nbd2
d4 e6 Nf3 b6 e4 d5 Nc3
d4 e6 Nf3 b6 e4 d5 e5
d4 e6 Nf3 b6 e4 d5 exd5
d4 e6 Nf3 b6 g3
d4 e6 Nf3 b6 g3 Bb7
d4 e6 Nf3 b6 g3 Bb7 Bg2
d4 e6 Nf3 b6 g3 Bb7 c4
d4 e6 Nf3 c5
d4 e6 Nf3 c5 c3
d4 e6 Nf3 c5 c3 Nc6
d4 e6 Nf3 c5 c3 Nc6 Bf4
d4 e6 Nf3 c5 c3 Nc6 Bg5
d4 e6 Nf3 c5 c3 Nc6 e3
d4 e6 Nf3 c5 c3 Nc6 e4
d4 e6 Nf3 c5 c3 Nc6 g3
d4 e6 Nf3 c5 c3 Nf6
d4 e6 Nf3 c5 c3 Nf6 Bf4
d4 e6 Nf3 c5 c3 Nf6 Bg5
d4 e6 Nf3 c5 c3 Nf6 Nbd2
d4 e6 Nf3 c5 c3 Nf6 e3
d4 e6 Nf3 c5 c3 Nf6 g3
d4 e6 Nf3 c5 c3 b6
d4 e6 Nf3 c5 c3 b6 Bf4
d4 e6 Nf3 c5 c3 b6 e4
d4 e6 Nf3 c5 c3 d5
d4 e6 Nf3 c5 c3 d5 Bf4
d4 e6 Nf3 c5 c3 d5 Bg5
d4 e6 Nf3 c5 c3 d5 e3
d4 e6 Nf3 c5 c3 d5 g3
d4 e6 Nf3 c5 c4
d4 e6 Nf3 c5 c4 Nf6
d4 e6 Nf3 c5 c4 Nf6 Nc3
d4 e6 Nf3 c5 c4 Nf6 d5
d4 e6 Nf3 c5 c4 Nf6 e3
d4 e6 Nf3 c5 c4 Nf6 g3
d4 e6 Nf3 c5 c4 a6
d4 e6 Nf3 c5 c4 cxd4
d4 e6 Nf3 c5 c4 cxd4 Nxd4
d4 e6 Nf3 c5 c4 d5
d4 e6 Nf3 c5 c4 d5 Nc3
d4 e6 Nf3 c5 c4 d5 cxd5
d4 e6 Nf3 c5 c4 d5 e3
d4 e6 Nf3 c5 c4 d5 g3
d4 e6 Nf3 c5 e3
d4 e6 Nf3 c5 e3 Nf6
d4 e6 Nf3 c5 e3 Nf6 Bd3
d4 e6 Nf3 c5 e3 Nf6 Be2
d4 e6 Nf3 c5 e3 Nf6 Nbd2
d4 e6 Nf3 c5 e3 Nf6 c3
d4 e6 Nf3 c5 e3 Nf6 c4
d4 e6 Nf3 c5 e3 b6
d4 e6 Nf3 c5 e3 b6 Bd3
d4 e6 Nf3 c5 e3 b6 Be2
d4 e6 Nf3 c5 e3 b6 c4
d4 e6 Nf3 c5 e3 d5
d4 e6 Nf3 c5 e3 d5 Bd3
d4 e6 Nf3 c5 e3 d5 Nbd2
d4 e6 Nf3 c5 e3 d5 b3
d4 e6 Nf3 c5 e3 d5 c3
d4 e6 Nf3 c5 e3 d5 c4
d4 e6 Nf3 c5 e4
d4 e6 Nf3 c5 e4 cxd4
d4 e6 Nf3 c5 e4 cxd4 Nxd4
d4 e6 Nf3 c5 g3
d4 e6 Nf3 c5 g3 Nc6
d4 e6 Nf3 c5 g3 Nc6 Bg2
d4 e6 Nf3 c5 g3 Nc6 c4
d4 e6 Nf3 c5 g3 Nf6
d4 e6 Nf3 c5 g3 Nf6 Bg2
d4 e6 Nf3 c5 g3 Nf6 c3
d4 e6 Nf3 c5 g3 Nf6 c4
d4 e6 Nf3 c5 g3 b5
d4 e6 Nf3 c5 g3 b5 Bg2
d4 e6 Nf3 c5 g3 b5 a4
d4 e6 Nf3 c5 g3 b5 e4
d4 e6 Nf3 c5 g3 b6
d4 e6 Nf3 c5 g3 b6 Bg2
d4 e6 Nf3 c5 g3 b6 d5
d4 e6 Nf3 c5 g3 b6 e4
d4 e6 Nf3 c5 g3 cxd4
d4 e6 Nf3 c5 g3 cxd4 Bg2
d4 e6 Nf3 c5 g3 cxd4 Nxd4
d4 e6 Nf3 d5
d4 e6 Nf3 d5 Bf4
d4 e6 Nf3 d5 Bf4 Bd6
d4 e6 Nf3 d5 Bf4 Bd6 Bg3
d4 e6 Nf3 d5 Bf4 Bd6 Bxd6
d4 e6 Nf3 d5 Bf4 Bd6 e3
d4 e6 Nf3 d5 Bf4 Nf6
d4 e6 Nf3 d5 Bf4 Nf6 Nbd2
d4 e6 Nf3 d5 Bf4 Nf6 c3
d4 e6 Nf3 d5 Bf4 Nf6 e3
d4 e6 Nf3 d5 Bf4 c5
d4 e6 Nf3 d5 Bf4 c5 c3
d4 e6 Nf3 d5 Bf4 c5 e3
d4 e6 Nf3 d5 Bf4 c6
d4 e6 Nf3 d5 Bf4 f5
d4 e6 Nf3 d5 Bg5
d4 e6 Nf3 d5 Bg5 Be7
d4 e6 Nf3 d5 Bg5 Be7 Bxe7
d4 e6 Nf3 d5 Bg5 Be7 h4
d4 e6 Nf3 d5 Bg5 Nf6
d4 e6 Nf3 d5 Bg5 Nf6 Nbd2
d4 e6 Nf3 d5 Bg5 Nf6 c3
d4 e6 Nf3 d5 Bg5 Nf6 c4
d4 e6 Nf3 d5 Bg5 Nf6 e3
d4 e6 Nf3 d5 Bg5 f6
d4 e6 Nf3 d5 c4
d4 e6 Nf3 d5 c4 Nf6
d4 e6 Nf3 d5 c4 Nf6 Bg5
d4 e6 Nf3 d5 c4 Nf6 Nc3
d4 e6 Nf3 d5 c4 Nf6 cxd5
d4 e6 Nf3 d5 c4 Nf6 e3
d4 e6 Nf3 d5 c4 Nf6 g3
d4 e6 Nf3 d5 c4 a6
d4 e6 Nf3 d5 c4 a6 Bg5
d4 e6 Nf3 d5 c4 a6 Nbd2
d4 e6 Nf3 d5 c4 a6 cxd5
d4 e6 Nf3 d5 c4 a6 e3
d4 e6 Nf3 d5 c4 a6 g3
d4 e6 Nf3 d5 c4 c5
d4 e6 Nf3 d5 c4 c5 Nc3
d4 e6 Nf3 d5 c4 c5 cxd5
d4 e6 Nf3 d5 c4 c5 e3
d4 e6 Nf3 d5 c4 c5 g3
d4 e6 Nf3 d5 c4 c6
d4 e6 Nf3 d5 c4 c6 Nbd2
d4 e6 Nf3 d5 c4 c6 Nc3
d4 e6 Nf3 d5 c4 c6 Qc2
d4 e6 Nf3 d5 c4 c6 e3
d4 e6 Nf3 d5 c4 c6 g3
d4 e6 Nf3 d5 c4 dxc4
d4 e6 Nf3 d5 c4 dxc4 Nc3
d4 e6 Nf3 d5 c4 dxc4 Qa4+
d4 e6 Nf3 d5 c4 dxc4 e3
d4 e6 Nf3 d5 c4 dxc4 e4
d4 e6 Nf3 d5 c4 dxc4 g3
d4 e6 Nf3 d5 e3
d4 e6 Nf3 d5 e3 Bd6
d4 e6 Nf3 d5 e3 Bd6 Bd3
d4 e6 Nf3 d5 e3 Bd6 Nbd2
d4 e6 Nf3 d5 e3 Bd6 b3
d4 e6 Nf3 d5 e3 Bd6 c4
d4 e6 Nf3 d5 e3 Nf6
d4 e6 Nf3 d5 e3 Nf6 Bd3
d4 e6 Nf3 d5 e3 Nf6 Be2
d4 e6 Nf3 d5 e3 Nf6 Nbd2
d4 e6 Nf3 d5 e3 Nf6 b3
d4 e6 Nf3 d5 e3 Nf6 c4
d4 e6 Nf3 d5 e3 c5
d4 e6 Nf3 d5 e3 c5 Bd3
d4 e6 Nf3 d5 e3 c5 Nbd2
d4 e6 Nf3 d5 e3 c5 b3
d4 e6 Nf3 d5 e3 c5 c3
d4 e6 Nf3 d5 e3 c5 c4
d4 e6 Nf3 d5 e3 c6
d4 e6 Nf3 d5 e3 c6 Bd3
d4 e6 Nf3 d5 e3 c6 Nbd2
d4 e6 Nf3 d5 e3 c6 b3
d4 e6 Nf3 d5 e3 c6 c4
d4 e6 Nf3 d5 e3 f5
d4 e6 Nf3 d5 e3 f5 Bd3
d4 e6 Nf3 d5 e3 f5 Be2
d4 e6 Nf3 d5 e3 f5 Ne5
d4 e6 Nf3 d5 e3 f5 c4
d4 e6 Nf3 d5 e3 f5 g4
d4 e6 Nf3 d5 g3
d4 e6 Nf3 d5 g3 Nf6
d4 e6 Nf3 d5 g3 Nf6 Bg2
d4 e6 Nf3 d5 g3 Nf6 c4
d4 e6 Nf3 d5 g3 b5
d4 e6 Nf3 d5 g3 b5 Bg2
d4 e6 Nf3 d5 g3 b5 Qd3
d4 e6 Nf3 d5 g3 b5 a4
d4 e6 Nf3 d5 g3 c5
d4 e6 Nf3 d5 g3 c5 Bg2
d4 e6 Nf3 d5 g3 c5 c3
d4 e6 Nf3 d5 g3 c5 c4
d4 e6 Nf3 d5 g3 c6
d4 e6 Nf3 d5 g3 c6 Bg2
d4 e6 Nf3 d5 g3 f5
d4 e6 Nf3 d5 g3 f5 Bg2
d4 e6 Nf3 d5 g3 f5 c4
d4 e6 Nf3 f5
d4 e6 Nf3 f5 Bf4
d4 e6 Nf3 f5 Bf4 Nf6
d4 e6 Nf3 f5 Bf4 Nf6 Nbd2
d4 e6 Nf3 f5 Bf4 Nf6 e3
d4 e6 Nf3 f5 Bf4 Nf6 h3
d4 e6 Nf3 f5 Bg5
d4 e6 Nf3 f5 Bg5 Be7
d4 e6 Nf3 f5 Bg5 Be7 Bxe7
d4 e6 Nf3 f5 Bg5 Be7 h4
d4 e6 Nf3 f5 Bg5 Nf6
d4 e6 Nf3 f5 Bg5 Nf6 Nbd2
d4 e6 Nf3 f5 Bg5 Nf6 Nc3
d4 e6 Nf3 f5 Bg5 Nf6 c4
d4 e6 Nf3 f5 Bg5 Nf6 e3
d4 e6 Nf3 f5 Bg5 Nf6 g3
d4 e6 Nf3 f5 c4
d4 e6 Nf3 f5 c4 Nf6
d4 e6 Nf3 f5 c4 Nf6 Bf4
d4 e6 Nf3 f5 c4 Nf6 Nc3
d4 e6 Nf3 f5 c4 Nf6 Qc2
d4 e6 Nf3 f5 c4 Nf6 e3
d4 e6 Nf3 f5 c4 Nf6 g3
d4 e6 Nf3 f5 c4 d5
d4 e6 Nf3 f5 d5
d4 e6 Nf3 f5 d5 Bb4+
d4 e6 Nf3 f5 d5 Bb4+ Bd2
d4 e6 Nf3 f5 d5 Bb4+ c3
d4 e6 Nf3 f5 d5 Bd6
d4 e6 Nf3 f5 d5 Be7
d4 e6 Nf3 f5 d5 Nf6
d4 e6 Nf3 f5 d5 Nf6 c4
d4 e6 Nf3 f5 d5 Nf6 dxe6
d4 e6 Nf3 f5 d5 exd5
d4 e6 Nf3 f5 d5 exd5 Qxd5
d4 e6 Nf3 f5 g3
d4 e6 Nf3 f5 g3 Nf6
d4 e6 Nf3 f5 g3 Nf6 Bg2
d4 e6 Nf3 f5 g3 Nf6 c4
d4 e6 Nf3 f5 g3 b6
d4 e6 Nf3 f5 g3 b6 Bg2
d4 e6 Nf3 f5 g3 b6 d5
d4 e6 Nf3 f5 g3 d5
d4 e6 Nf3 f5 g3 d5 Bg2
d4 e6 Nf3 f5 g3 d5 c4
d4 e6 c4
d4 e6 c4 Bb4+
d4 e6 c4 Bb4+ Bd2
d4 e6 c4 Bb4+ Bd2 Bxd2+
d4 e6 c4 Bb4+ Bd2 Bxd2+ Nxd2
d4 e6 c4 Bb4+ Bd2 Bxd2+ Qxd2
d4 e6 c4 Bb4+ Bd2 Qe7
d4 e6 c4 Bb4+ Bd2 Qe7 Nc3
d4 e6 c4 Bb4+ Bd2 Qe7 Nf3
d4 e6 c4 Bb4+ Bd2 Qe7 a3
d4 e6 c4 Bb4+ Bd2 Qe7 e4
d4 e6 c4 Bb4+ Bd2 Qe7 g3
d4 e6 c4 Bb4+ Bd2 a5
d4 e6 c4 Bb4+ Bd2 a5 Nc3
d4 e6 c4 Bb4+ Bd2 a5 Nf3
d4 e6 c4 Bb4+ Bd2 a5 a3
d4 e6 c4 Bb4+ Bd2 a5 e4
d4 e6 c4 Bb4+ Bd2 a5 g3
d4 e6 c4 Bb4+ Bd2 c5
d4 e6 c4 Bb4+ Bd2 c5 Bxb4
d4 e6 c4 Bb4+ Bd2 c5 Nf3
d4 e6 c4 Bb4+ Bd2 c5 g3
d4 e6 c4 Bb4+ Nc3
d4 e6 c4 Bb4+ Nc3 Bxc3+
d4 e6 c4 Bb4+ Nc3 Bxc3+ bxc3
d4 e6 c4 Bb4+ Nc3 Nf6
d4 e6 c4 Bb4+ Nc3 Nf6 Bg5
d4 e6 c4 Bb4+ Nc3 Nf6 Nf3
d4 e6 c4 Bb4+ Nc3 Nf6 Qc2
d4 e6 c4 Bb4+ Nc3 Nf6 e3
d4 e6 c4 Bb4+ Nc3 Nf6 f3
d4 e6 c4 Bb4+ Nc3 b6
d4 e6 c4 Bb4+ Nc3 b6 Bd2
d4 e6 c4 Bb4+ Nc3 b6 Nf3
d4 e6 c4 Bb4+ Nc3 b6 Qc2
d4 e6 c4 Bb4+ Nc3 b6 e3
d4 e6 c4 Bb4+ Nc3 b6 e4
d4 e6 c4 Bb4+ Nc3 c5
d4 e6 c4 Bb4+ Nc3 c5 Nf3
d4 e6 c4 Bb4+ Nc3 c5 a3
d4 e6 c4 Bb4+ Nc3 c5 d5
d4 e6 c4 Bb4+ Nc3 c5 dxc5
d4 e6 c4 Bb4+ Nc3 c5 e3
d4 e6 c4 Bb4+ Nc3 f5
d4 e6 c4 Bb4+ Nc3 f5 Nf3
d4 e6 c4 Bb4+ Nc3 f5 Qb3
d4 e6 c4 Bb4+ Nc3 f5 Qc2
d4 e6 c4 Bb4+ Nc3 f5 e3
d4 e6 c4 Bb4+ Nc3 f5 g3
d4 e6 c4 Bb4+ Nd2
d4 e6 c4 Bb4+ Nd2 Nf6
d4 e6 c4 Bb4+ Nd2 Nf6 Nf3
d4 e6 c4 Bb4+ Nd2 Nf6 a3
d4 e6 c4 Bb4+ Nd2 Nf6 e3
d4 e6 c4 Bb4+ Nd2 Nf6 g3
d4 e6 c4 Bb4+ Nd2 b6
d4 e6 c4 Bb4+ Nd2 b6 Nf3
d4 e6 c4 Bb4+ Nd2 b6 Qb3
d4 e6 c4 Bb4+ Nd2 b6 a3
d4 e6 c4 Bb4+ Nd2 b6 e4
d4 e6 c4 Bb4+ Nd2 c5
d4 e6 c4 Bb4+ Nd2 c5 Nf3
d4 e6 c4 Bb4+ Nd2 c5 a3
d4 e6 c4 Bb4+ Nd2 c5 dxc5
d4 e6 c4 Bb4+ Nd2 c5 e3
d4 e6 c4 Bb4+ Nd2 d5
d4 e6 c4 Bb4+ Nd2 d5 Nf3
d4 e6 c4 Bb4+ Nd2 d5 Qa4+
d4 e6 c4 Bb4+ Nd2 d5 Qc2
d4 e6 c4 Bb4+ Nd2 d5 a3
d4 e6 c4 Bb4+ Nd2 d5 e3
d4 e6 c4 Bb4+ Nd2 f5
d4 e6 c4 Bb4+ Nd2 f5 Nf3
d4 e6 c4 Bb4+ Nd2 f5 a3
d4 e6 c4 Bb4+ Nd2 f5 g3
d4 e6 c4 Nf6
d4 e6 c4 Nf6 Nc3
d4 e6 c4 Nf6 Nc3 Bb4
d4 e6 c4 Nf6 Nc3 Bb4 Bg5
d4 e6 c4 Nf6 Nc3 Bb4 Nf3
d4 e6 c4 Nf6 Nc3 Bb4 Qc2
d4 e6 c4 Nf6 Nc3 Bb4 e3
d4 e6 c4 Nf6 Nc3 Bb4 f3
d4 e6 c4 Nf6 Nc3 c5
d4 e6 c4 Nf6 Nc3 c5 Nf3
d4 e6 c4 Nf6 Nc3 c5 d5
d4 e6 c4 Nf6 Nc3 c5 e3
d4 e6 c4 Nf6 Nc3 d5
d4 e6 c4 Nf6 Nc3 d5 Bg5
d4 e6 c4 Nf6 Nc3 d5 Nf3
d4 e6 c4 Nf6 Nc3 d5 cxd5
d4 e6 c4 Nf6 Nf3
d4 e6 c4 Nf6 Nf3 Bb4+
d4 e6 c4 Nf6 Nf3 Bb4+ Bd2
d4 e6 c4 Nf6 Nf3 Bb4+ Nbd2
d4 e6 c4 Nf6 Nf3 Bb4+ Nc3
d4 e6 c4 Nf6 Nf3 b6
d4 e6 c4 Nf6 Nf3 b6 Bf4
d4 e6 c4 Nf6 Nf3 b6 Nc3
d4 e6 c4 Nf6 Nf3 b6 a3
d4 e6 c4 Nf6 Nf3 b6 e3
d4 e6 c4 Nf6 Nf3 b6 g3
d4 e6 c4 Nf6 Nf3 c5
d4 e6 c4 Nf6 Nf3 c5 Nc3
d4 e6 c4 Nf6 Nf3 c5 d5
d4 e6 c4 Nf6 Nf3 c5 e3
d4 e6 c4 Nf6 Nf3 c5 g3
d4 e6 c4 Nf6 Nf3 d5
d4 e6 c4 Nf6 Nf3 d5 Bg5
d4 e6 c4 Nf6 Nf3 d5 Nc3
d4 e6 c4 Nf6 Nf3 d5 cxd5
d4 e6 c4 Nf6 Nf3 d5 e3
d4 e6 c4 Nf6 Nf3 d5 g3
d4 e6 c4 Nf6 g3
d4 e6 c4 Nf6 g3 Bb4+
d4 e6 c4 Nf6 g3 Bb4+ Bd2
d4 e6 c4 Nf6 g3 Bb4+ Nc3
d4 e6 c4 Nf6 g3 Bb4+ Nd2
d4 e6 c4 Nf6 g3 c5
d4 e6 c4 Nf6 g3 c5 Nf3
d4 e6 c4 Nf6 g3 c5 d5
d4 e6 c4 Nf6 g3 d5
d4 e6 c4 Nf6 g3 d5 Bg2
d4 e6 c4 Nf6 g3 d5 Nf3
d4 e6 c4 b6
d4 e6 c4 b6 Nc3
d4 e6 c4 b6 Nc3 Bb4
d4 e6 c4 b6 Nc3 Bb4 Bd2
d4 e6 c4 b6 Nc3 Bb4 Nf3
d4 e6 c4 b6 Nc3 Bb4 Qc2
d4 e6 c4 b6 Nc3 Bb4 e3
d4 e6 c4 b6 Nc3 Bb4 e4
d4 e6 c4 b6 Nc3 Bb7
d4 e6 c4 b6 Nc3 Bb7 Nf3
d4 e6 c4 b6 Nc3 Bb7 Qc2
d4 e6 c4 b6 Nc3 Bb7 a3
d4 e6 c4 b6 Nc3 Bb7 e3
d4 e6 c4 b6 Nc3 Bb7 e4
d4 e6 c4 b6 Nf3
d4 e6 c4 b6 Nf3 Bb7
d4 e6 c4 b6 Nf3 Bb7 Bf4
d4 e6 c4 b6 Nf3 Bb7 Nc3
d4 e6 c4 b6 Nf3 Bb7 a3
d4 e6 c4 b6 Nf3 Bb7 e3
d4 e6 c4 b6 Nf3 Bb7 g3
d4 e6 c4 b6 Nf3 Nf6
d4 e6 c4 b6 Nf3 Nf6 Bf4
d4 e6 c4 b6 Nf3 Nf6 Nc3
d4 e6 c4 b6 Nf3 Nf6 a3
d4 e6 c4 b6 Nf3 Nf6 e3
d4 e6 c4 b6 Nf3 Nf6 g3
d4 e6 c4 b6 a3
d4 e6 c4 b6 a3 Bb7
d4 e6 c4 b6 a3 Bb7 Nc3
d4 e6 c4 b6 a3 Bb7 d5
d4 e6 c4 b6 a3 Nf6
d4 e6 c4 b6 a3 Nf6 Nc3
d4 e6 c4 b6 a3 Nf6 Nf3
d4 e6 c4 b6 a3 Nf6 d5
d4 e6 c4 b6 a3 c5
d4 e6 c4 b6 a3 c5 d5
d4 e6 c4 b6 a3 f5
d4 e6 c4 b6 a3 f5 Nc3
d4 e6 c4 b6 a3 f5 Nf3
d4 e6 c4 b6 a3 f5 d5
d4 e6 c4 b6 a3 f5 g3
d4 e6 c4 b6 a3 g6
d4 e6 c4 b6 a3 g6 Nc3
d4 e6 c4 b6 a3 g6 Nf3
d4 e6 c4 b6 a3 g6 e4
d4 e6 c4 b6 e4
d4 e6 c4 b6 e4 Bb4+
d4 e6 c4 b6 e4 Bb4+ Bd2
d4 e6 c4 b6 e4 Bb4+ Nc3
d4 e6 c4 b6 e4 Bb4+ Nd2
d4 e6 c4 b6 e4 Bb7
d4 e6 c4 b6 e4 Bb7 Bd3
d4 e6 c4 b6 e4 Bb7 Nc3
d4 e6 c4 b6 e4 Bb7 Qc2
d4 e6 c4 b6 e4 Bb7 d5
d4 e6 c4 b6 e4 Bb7 f3
d4 e6 c4 d5
d4 e6 c4 d5 Nc3
d4 e6 c4 d5 Nc3 Bb4
d4 e6 c4 d5 Nc3 Bb4 Nf3
d4 e6 c4 d5 Nc3 Bb4 Qa4+
d4 e6 c4 d5 Nc3 Bb4 a3
d4 e6 c4 d5 Nc3 Bb4 cxd5
d4 e6 c4 d5 Nc3 Bb4 e3
d4 e6 c4 d5 Nc3 Be7
d4 e6 c4 d5 Nc3 Be7 Bf4
d4 e6 c4 d5 Nc3 Be7 Nf3
d4 e6 c4 d5 Nc3 Be7 cxd5
d4 e6 c4 d5 Nc3 Nf6
d4 e6 c4 d5 Nc3 Nf6 Bg5
d4 e6 c4 d5 Nc3 Nf6 Nf3
d4 e6 c4 d5 Nc3 Nf6 cxd5
d4 e6 c4 d5 Nc3 c5
d4 e6 c4 d5 Nc3 c5 Nf3
d4 e6 c4 d5 Nc3 c5 cxd5
d4 e6 c4 d5 Nc3 c5 e3
d4 e6 c4 d5 Nc3 c6
d4 e6 c4 d5 Nc3 c6 Nf3
d4 e6 c4 d5 Nc3 c6 cxd5
d4 e6 c4 d5 Nc3 c6 e3
d4 e6 c4 d5 Nc3 c6 e4
d4 e6 c4 d5 Nf3
d4 e6 c4 d5 Nf3 Nf6
d4 e6 c4 d5 Nf3 Nf6 Bg5
d4 e6 c4 d5 Nf3 Nf6 Nc3
d4 e6 c4 d5 Nf3 Nf6 cxd5
d4 e6 c4 d5 Nf3 Nf6 e3
d4 e6 c4 d5 Nf3 Nf6 g3
d4 e6 c4 d5 Nf3 a6
d4 e6 c4 d5 Nf3 a6 Bg5
d4 e6 c4 d5 Nf3 a6 Nbd2
d4 e6 c4 d5 Nf3 a6 cxd5
d4 e6 c4 d5 Nf3 a6 e3
d4 e6 c4 d5 Nf3 a6 g3
d4 e6 c4 d5 Nf3 c5
d4 e6 c4 d5 Nf3 c5 Nc3
d4 e6 c4 d5 Nf3 c5 cxd5
d4 e6 c4 d5 Nf3 c5 e3
d4 e6 c4 d5 Nf3 c5 g3
d4 e6 c4 d5 Nf3 c6
d4 e6 c4 d5 Nf3 c6 Nbd2
d4 e6 c4 d5 Nf3 c6 Nc3
d4 e6 c4 d5 Nf3 c6 Qc2
d4 e6 c4 d5 Nf3 c6 e3
d4 e6 c4 d5 Nf3 c6 g3
d4 e6 c4 d5 Nf3 dxc4
d4 e6 c4 d5 Nf3 dxc4 Nc3
d4 e6 c4 d5 Nf3 dxc4 Qa4+
d4 e6 c4 d5 Nf3 dxc4 e3
d4 e6 c4 d5 Nf3 dxc4 e4
d4 e6 c4 d5 Nf3 dxc4 g3
d4 e6 c4 d5 g3
d4 e6 c4 d5 g3 Bb4+
d4 e6 c4 d5 g3 Nf6
d4 e6 c4 d5 g3 Nf6 Bg2
d4 e6 c4 d5 g3 Nf6 Nf3
d4 e6 c4 d5 g3 c5
d4 e6 c4 d5 g3 c5 Bg2
d4 e6 c4 d5 g3 c5 Nf3
d4 e6 c4 d5 g3 c5 cxd5
d4 e6 c4 d5 g3 c6
d4 e6 c4 d5 g3 c6 Bg2
d4 e6 c4 d5 g3 c6 Nd2
d4 e6 c4 d5 g3 c6 Nf3
d4 e6 c4 d5 g3 c6 Qc2
d4 e6 c4 d5 g3 dxc4
d4 e6 c4 d5 g3 dxc4 Bg2
d4 e6 c4 d5 g3 dxc4 Nf3
d4 e6 c4 d5 g3 dxc4 Qa4+
d4 e6 c4 f5
d4 e6 c4 f5 Nc3
d4 e6 c4 f5 Nc3 Bb4
d4 e6 c4 f5 Nc3 Bb4 Nf3
d4 e6 c4 f5 Nc3 Bb4 Qb3
d4 e6 c4 f5 Nc3 Bb4 Qc2
d4 e6 c4 f5 Nc3 Bb4 e3
d4 e6 c4 f5 Nc3 Bb4 g3
d4 e6 c4 f5 Nc3 Nf6
d4 e6 c4 f5 Nc3 Nf6 Bg5
d4 e6 c4 f5 Nc3 Nf6 Nf3
d4 e6 c4 f5 Nc3 Nf6 Qc2
d4 e6 c4 f5 Nc3 Nf6 e3
d4 e6 c4 f5 Nc3 Nf6 g3
d4 e6 c4 f5 Nc3 d5
d4 e6 c4 f5 Nf3
d4 e6 c4 f5 Nf3 Nf6
d4 e6 c4 f5 Nf3 Nf6 Bf4
d4 e6 c4 f5 Nf3 Nf6 Nc3
d4 e6 c4 f5 Nf3 Nf6 Qc2
d4 e6 c4 f5 Nf3 Nf6 e3
d4 e6 c4 f5 Nf3 Nf6 g3
d4 e6 c4 f5 Nf3 d5
d4 e6 c4 f5 g3
d4 e6 c4 f5 g3 Nf6
d4 e6 c4 f5 g3 Nf6 Bg2
d4 e6 c4 f5 g3 Nf6 Nf3
d4 e6 c4 f5 g3 d5
d4 e6 c4 f5 g3 d5 Bg2
d4 e6 c4 f5 g3 d5 Nf3
d4 e6 e4
d4 e6 e4 d5
d4 e6 e4 d5 Nc3
d4 e6 e4 d5 Nc3 Bb4
d4 e6 e4 d5 Nc3 Bb4 Bd3
d4 e6 e4 d5 Nc3 Bb4 Ne2
d4 e6 e4 d5 Nc3 Bb4 a3
d4 e6 e4 d5 Nc3 Bb4 e5
d4 e6 e4 d5 Nc3 Bb4 exd5
d4 e6 e4 d5 Nc3 Nc6
d4 e6 e4 d5 Nc3 Nc6 Bb5
d4 e6 e4 d5 Nc3 Nc6 Be3
d4 e6 e4 d5 Nc3 Nc6 Nf3
d4 e6 e4 d5 Nc3 Nc6 e5
d4 e6 e4 d5 Nc3 Nc6 exd5
d4 e6 e4 d5 Nc3 Nf6
d4 e6 e4 d5 Nc3 Nf6 Bg5
d4 e6 e4 d5 Nc3 Nf6 e5
d4 e6 e4 d5 Nc3 Nf6 exd5
d4 e6 e4 d5 Nc3 dxe4
d4 e6 e4 d5 Nc3 dxe4 Nxe4
d4 e6 e4 d5 Nd2
d4 e6 e4 d5 Nd2 Be7
d4 e6 e4 d5 Nd2 Be7 Bd3
d4 e6 e4 d5 Nd2 Be7 Ngf3
d4 e6 e4 d5 Nd2 Be7 c3
d4 e6 e4 d5 Nd2 Be7 e5
d4 e6 e4 d5 Nd2 Nc6
d4 e6 e4 d5 Nd2 Nc6 Ngf3
d4 e6 e4 d5 Nd2 Nc6 c3
d4 e6 e4 d5 Nd2 Nf6
d4 e6 e4 d5 Nd2 Nf6 Bd3
d4 e6 e4 d5 Nd2 Nf6 e5
d4 e6 e4 d5 Nd2 c5
d4 e6 e4 d5 Nd2 c5 Ngf3
d4 e6 e4 d5 Nd2 c5 c3
d4 e6 e4 d5 Nd2 c5 exd5
d4 e6 e4 d5 Nd2 dxe4
d4 e6 e4 d5 Nd2 dxe4 Nxe4
d4 e6 e4 d5 e5
d4 e6 e4 d5 e5 b6
d4 e6 e4 d5 e5 b6 Bb5+
d4 e6 e4 d5 e5 b6 Nf3
d4 e6 e4 d5 e5 b6 Nh3
d4 e6 e4 d5 e5 b6 c3
d4 e6 e4 d5 e5 b6 f4
d4 e6 e4 d5 e5 c5
d4 e6 e4 d5 e5 c5 Nf3
d4 e6 e4 d5 e5 c5 c3
d4 e6 e4 d5 exd5
d4 e6 e4 d5 exd5 exd5
d4 e6 e4 d5 exd5 exd5 Bd3
d4 e6 e4 d5 exd5 exd5 Bf4
d4 e6 e4 d5 exd5 exd5 Nc3
d4 e6 e4 d5 exd5 exd5 Nf3
d4 e6 e4 d5 exd5 exd5 c4
d4 e6 g3
d4 e6 g3 Nf6
d4 e6 g3 Nf6 Bg2
d4 e6 g3 Nf6 Bg2 Be7
d4 e6 g3 Nf6 Bg2 c5
d4 e6 g3 Nf6 Bg2 c5 Nf3
d4 e6 g3 Nf6 Bg2 c5 c3
d4 e6 g3 Nf6 Bg2 c5 dxc5
d4 e6 g3 Nf6 Bg2 c5 e3
d4 e6 g3 Nf6 Bg2 d5
d4 e6 g3 Nf6 Bg2 d5 Nf3
d4 e6 g3 Nf6 Bg2 d5 c4
d4 e6 g3 Nf6 Nf3
d4 e6 g3 Nf6 c4
d4 e6 g3 Nf6 c4 Bb4+
d4 e6 g3 Nf6 c4 Bb4+ Bd2
d4 e6 g3 Nf6 c4 Bb4+ Nc3
d4 e6 g3 Nf6 c4 Bb4+ Nd2
d4 e6 g3 Nf6 c4 c5
d4 e6 g3 Nf6 c4 c5 Nf3
d4 e6 g3 Nf6 c4 c5 d5
d4 e6 g3 Nf6 c4 d5
d4 e6 g3 Nf6 c4 d5 Bg2
d4 e6 g3 Nf6 c4 d5 Nf3
d4 e6 g3 c5
d4 e6 g3 c5 Bg2
d4 e6 g3 c5 Nf3
d4 e6 g3 c5 Nf3 Nc6
d4 e6 g3 c5 Nf3 Nc6 Bg2
d4 e6 g3 c5 Nf3 Nc6 c4
d4 e6 g3 c5 Nf3 Nf6
d4 e6 g3 c5 Nf3 Nf6 Bg2
d4 e6 g3 c5 Nf3 Nf6 c3
d4 e6 g3 c5 Nf3 Nf6 c4
d4 e6 g3 c5 Nf3 b5
d4 e6 g3 c5 Nf3 b5 Bg2
d4 e6 g3 c5 Nf3 b5 a4
d4 e6 g3 c5 Nf3 b5 e4
d4 e6 g3 c5 Nf3 b6
d4 e6 g3 c5 Nf3 b6 Bg2
d4 e6 g3 c5 Nf3 b6 d5
d4 e6 g3 c5 Nf3 b6 e4
d4 e6 g3 c5 Nf3 cxd4
d4 e6 g3 c5 Nf3 cxd4 Bg2
d4 e6 g3 c5 Nf3 cxd4 Nxd4
d4 e6 g3 c5 c3
d4 e6 g3 d5
d4 e6 g3 d5 Bg2
d4 e6 g3 d5 Bg2 Nf6
d4 e6 g3 d5 Bg2 Nf6 Nf3
d4 e6 g3 d5 Bg2 Nf6 c4
d4 e6 g3 d5 Bg2 b5
d4 e6 g3 d5 Bg2 c5
d4 e6 g3 d5 Bg2 c6
d4 e6 g3 d5 Bg2 f5
d4 e6 g3 d5 Nf3
d4 e6 g3 d5 Nf3 Nf6
d4 e6 g3 d5 Nf3 Nf6 Bg2
d4 e6 g3 d5 Nf3 Nf6 c4
d4 e6 g3 d5 Nf3 b5
d4 e6 g3 d5 Nf3 b5 Bg2
d4 e6 g3 d5 Nf3 b5 Qd3
d4 e6 g3 d5 Nf3 b5 a4
d4 e6 g3 d5 Nf3 c5
d4 e6 g3 d5 Nf3 c5 Bg2
d4 e6 g3 d5 Nf3 c5 c3
d4 e6 g3 d5 Nf3 c5 c4
d4 e6 g3 d5 Nf3 c6
d4 e6 g3 d5 Nf3 c6 Bg2
d4 e6 g3 d5 Nf3 f5
d4 e6 g3 d5 Nf3 f5 Bg2
d4 e6 g3 d5 Nf3 f5 c4
d4 e6 g3 d5 c4
d4 e6 g3 f5
d4 e6 g3 f5 Bg2
d4 e6 g3 f5 Bg2 Nf6
d4 e6 g3 f5 Bg2 Nf6 Nd2
d4 e6 g3 f5 Bg2 Nf6 Nf3
d4 e6 g3 f5 Bg2 Nf6 Nh3
d4 e6 g3 f5 Bg2 Nf6 c4
d4 e6 g3 f5 Bg2 d5
d4 e6 g3 f5 Bg2 d5 Nf3
d4 e6 g3 f5 Bg2 d5 Nh3
d4 e6 g3 f5 Bg2 d5 c4
d4 e6 g3 f5 Nf3
d4 e6 g3 f5 c4
d4 f5
d4 f5 Bg5
d4 f5 Bg5 Nf6
d4 f5 Bg5 Nf6 Bxf6
d4 f5 Bg5 Nf6 Bxf6 exf6
d4 f5 Bg5 Nf6 Nc3
d4 f5 Bg5 Nf6 Nd2
d4 f5 Bg5 Nf6 e3
d4 f5 Bg5 c6
d4 f5 Bg5 c6 Nc3
d4 f5 Bg5 c6 Nc3 Qb6
d4 f5 Bg5 c6 Nc3 d5
d4 f5 Bg5 c6 Nd2
d4 f5 Bg5 c6 Nd2 Qb6
d4 f5 Bg5 c6 Nd2 d5
d4 f5 Bg5 c6 Nd2 g6
d4 f5 Bg5 c6 c3
d4 f5 Bg5 c6 c4
d4 f5 Bg5 c6 c4 Qb6
d4 f5 Bg5 c6 c4 d6
d4 f5 Bg5 c6 c4 g6
d4 f5 Bg5 c6 c4 h6
d4 f5 Bg5 c6 e3
d4 f5 Bg5 c6 e3 Qb6
d4 f5 Bg5 c6 e3 g6
d4 f5 Bg5 d5
d4 f5 Bg5 d5 Nc3
d4 f5 Bg5 d5 c4
d4 f5 Bg5 d5 e3
d4 f5 Bg5 d5 e3 Be6
d4 f5 Bg5 d5 e3 Nf6
d4 f5 Bg5 d5 e3 Qd6
d4 f5 Bg5 d5 e3 c6
d4 f5 Bg5 d5 e3 g6
d4 f5 Bg5 g6
d4 f5 Bg5 g6 Nc3
d4 f5 Bg5 g6 Nc3 Bg7
d4 f5 Bg5 g6 Nc3 Nf6
d4 f5 Bg5 g6 Nc3 Nh6
d4 f5 Bg5 g6 Nc3 d5
d4 f5 Bg5 g6 Nd2
d4 f5 Bg5 g6 Nd2 Bg7
d4 f5 Bg5 g6 Nd2 Nf6
d4 f5 Bg5 g6 Nd2 Nh6
d4 f5 Bg5 g6 Nd2 d5
d4 f5 Bg5 g6 e3
d4 f5 Bg5 g6 e3 Bg7
d4 f5 Bg5 g6 e3 Nh6
d4 f5 Bg5 g6 e4
d4 f5 Bg5 g6 h4
d4 f5 Bg5 g6 h4 Bg7
d4 f5 Bg5 g6 h4 Nh6
d4 f5 Bg5 g6 h4 h6
d4 f5 Bg5 h6
d4 f5 Bg5 h6 Bd2
d4 f5 Bg5 h6 Bd2 Nf6
d4 f5 Bg5 h6 Bf4
d4 f5 Bg5 h6 Bf4 Nf6
d4 f5 Bg5 h6 Bf4 d6
d4 f5 Bg5 h6 Bh4
d4 f5 Bg5 h6 Bh4 c5
d4 f5 Bg5 h6 Bh4 g5
d4 f5 Nc3
d4 f5 Nc3 Nf6
d4 f5 Nc3 Nf6 Bf4
d4 f5 Nc3 Nf6 Bf4 c6
d4 f5 Nc3 Nf6 Bf4 d5
d4 f5 Nc3 Nf6 Bf4 d6
d4 f5 Nc3 Nf6 Bf4 e6
d4 f5 Nc3 Nf6 Bf4 g6
d4 f5 Nc3 Nf6 Bg5
d4 f5 Nc3 Nf6 Bg5 Nc6
d4 f5 Nc3 Nf6 Bg5 c6
d4 f5 Nc3 Nf6 Bg5 d5
d4 f5 Nc3 Nf6 Bg5 e6
d4 f5 Nc3 Nf6 Bg5 g6
d4 f5 Nc3 d5
d4 f5 Nc3 d5 Bf4
d4 f5 Nc3 d5 Bf4 Nf6
d4 f5 Nc3 d5 Bf4 a6
d4 f5 Nc3 d5 Bf4 c6
d4 f5 Nc3 d5 Bf4 e6
d4 f5 Nc3 d5 Bg5
d4 f5 Nc3 d5 Bg5 Be6
d4 f5 Nc3 d5 Bg5 Nf6
d4 f5 Nc3 d5 Bg5 c6
d4 f5 Nc3 d5 Bg5 g6
d4 f5 Nc3 d5 Bg5 h6
d4 f5 Nc3 d5 Nf3
d4 f5 Nc3 d5 Nf3 Nf6
d4 f5 Nc3 d5 Nf3 c6
d4 f5 Nc3 d5 Nf3 e6
d4 f5 Nc3 d5 e4
d4 f5 Nc3 d5 e4 dxe4
d4 f5 Nc3 d5 e4 fxe4
d4 f5 Nc3 d5 f3
d4 f5 Nc3 d5 f3 Nf6
d4 f5 Nc3 d5 f3 c5
d4 f5 Nc3 d5 f3 e6
d4 f5 Nc3 g6
d4 f5 Nc3 g6 e4
d4 f5 Nc3 g6 e4 fxe4
d4 f5 Nc3 g6 h4
d4 f5 Nf3
d4 f5 Nf3 Nf6
d4 f5 Nf3 Nf6 Bf4
d4 f5 Nf3 Nf6 Bf4 b6
d4 f5 Nf3 Nf6 Bf4 c6
d4 f5 Nf3 Nf6 Bf4 d6
d4 f5 Nf3 Nf6 Bf4 e6
d4 f5 Nf3 Nf6 Bf4 g6
d4 f5 Nf3 Nf6 Bg5
d4 f5 Nf3 Nf6 Bg5 Ne4
d4 f5 Nf3 Nf6 Bg5 c6
d4 f5 Nf3 Nf6 Bg5 d5
d4 f5 Nf3 Nf6 Bg5 e6
d4 f5 Nf3 Nf6 Bg5 g6
d4 f5 Nf3 Nf6 c4
d4 f5 Nf3 Nf6 c4 d6
d4 f5 Nf3 Nf6 c4 e6
d4 f5 Nf3 Nf6 c4 g6
d4 f5 Nf3 Nf6 e3
d4 f5 Nf3 Nf6 e3 e6
d4 f5 Nf3 Nf6 e3 g6
d4 f5 Nf3 Nf6 g3
d4 f5 Nf3 Nf6 g3 b6
d4 f5 Nf3 Nf6 g3 d6
d4 f5 Nf3 Nf6 g3 e6
d4 f5 Nf3 Nf6 g3 g6
d4 f5 Nf3 d6
d4 f5 Nf3 d6 Bf4
d4 f5 Nf3 d6 Nc3
d4 f5 Nf3 d6 Nc3 Nf6
d4 f5 Nf3 d6 Nc3 d5
d4 f5 Nf3 d6 Nc3 g6
d4 f5 Nf3 d6 b3
d4 f5 Nf3 d6 b3 Nf6
d4 f5 Nf3 d6 b3 e6
d4 f5 Nf3 d6 b3 g6
d4 f5 Nf3 d6 c4
d4 f5 Nf3 d6 c4 Nf6
d4 f5 Nf3 d6 c4 g6
d4 f5 Nf3 d6 g3
d4 f5 Nf3 d6 g3 Nf6
d4 f5 Nf3 d6 g3 g6
d4 f5 Nf3 e6
d4 f5 Nf3 e6 Bf4
d4 f5 Nf3 e6 Bf4 Nf6
d4 f5 Nf3 e6 Bg5
d4 f5 Nf3 e6 Bg5 Be7
d4 f5 Nf3 e6 Bg5 Nf6
d4 f5 Nf3 e6 c4
d4 f5 Nf3 e6 c4 Nf6
d4 f5 Nf3 e6 c4 d5
d4 f5 Nf3 e6 d5
d4 f5 Nf3 e6 d5 Bb4+
d4 f5 Nf3 e6 d5 Bd6
d4 f5 Nf3 e6 d5 Be7
d4 f5 Nf3 e6 d5 Nf6
d4 f5 Nf3 e6 d5 exd5
d4 f5 Nf3 e6 g3
d4 f5 Nf3 e6 g3 Nf6
d4 f5 Nf3 e6 g3 b6
d4 f5 Nf3 e6 g3 d5
d4 f5 Nf3 g6
d4 f5 Nf3 g6 Bf4
d4 f5 Nf3 g6 Nc3
d4 f5 Nf3 g6 c4
d4 f5 Nf3 g6 c4 Bg7
d4 f5 Nf3 g6 c4 Nf6
d4 f5 Nf3 g6 c4 d6
d4 f5 Nf3 g6 g3
d4 f5 Nf3 g6 g3 Bg7
d4 f5 Nf3 g6 g3 Nf6
d4 f5 Nf3 g6 h4
d4 f5 Nf3 g6 h4 Bg7
d4 f5 Nf3 g6 h4 Nf6
d4 f5 c4
d4 f5 c4 Nf6
d4 f5 c4 Nf6 Nc3
d4 f5 c4 Nf6 Nc3 d6
d4 f5 c4 Nf6 Nc3 e6
d4 f5 c4 Nf6 Nc3 g6
d4 f5 c4 Nf6 Nf3
d4 f5 c4 Nf6 Nf3 d6
d4 f5 c4 Nf6 Nf3 e6
d4 f5 c4 Nf6 Nf3 g6
d4 f5 c4 Nf6 g3
d4 f5 c4 Nf6 g3 d6
d4 f5 c4 Nf6 g3 e6
d4 f5 c4 Nf6 g3 g6
d4 f5 c4 d6
d4 f5 c4 d6 Nc3
d4 f5 c4 d6 Nc3 Nf6
d4 f5 c4 d6 Nc3 g6
d4 f5 c4 d6 Nf3
d4 f5 c4 d6 Nf3 Nf6
d4 f5 c4 d6 Nf3 g6
d4 f5 c4 d6 g3
d4 f5 c4 d6 g3 Nf6
d4 f5 c4 d6 g3 g6
d4 f5 c4 e6
d4 f5 c4 e6 Nc3
d4 f5 c4 e6 Nc3 Bb4
d4 f5 c4 e6 Nc3 Nf6
d4 f5 c4 e6 Nc3 d5
d4 f5 c4 e6 Nf3
d4 f5 c4 e6 Nf3 Nf6
d4 f5 c4 e6 Nf3 d5
d4 f5 c4 e6 g3
d4 f5 c4 e6 g3 Nf6
d4 f5 c4 e6 g3 d5
d4 f5 c4 g6
d4 f5 c4 g6 Nc3
d4 f5 c4 g6 Nc3 Bg7
d4 f5 c4 g6 Nc3 Nf6
d4 f5 c4 g6 Nf3
d4 f5 c4 g6 Nf3 Bg7
d4 f5 c4 g6 Nf3 Nf6
d4 f5 c4 g6 Nf3 d6
d4 f5 c4 g6 e4
d4 f5 c4 g6 g3
d4 f5 c4 g6 g3 Bg7
d4 f5 c4 g6 g3 Nf6
d4 f5 c4 g6 h4
d4 f5 c4 g6 h4 Bg7
d4 f5 c4 g6 h4 Nf6
d4 f5 g3
d4 f5 g3 Nf6
d4 f5 g3 Nf6 Bg2
d4 f5 g3 Nf6 Bg2 d6
d4 f5 g3 Nf6 Bg2 e6
d4 f5 g3 Nf6 Bg2 g6
d4 f5 g3 Nf6 Nf3
d4 f5 g3 Nf6 Nf3 b6
d4 f5 g3 Nf6 Nf3 d6
d4 f5 g3 Nf6 Nf3 e6
d4 f5 g3 Nf6 Nf3 g6
d4 f5 g3 Nf6 c4
d4 f5 g3 Nf6 c4 d6
d4 f5 g3 Nf6 c4 e6
d4 f5 g3 Nf6 c4 g6
d4 f5 g3 e6
d4 f5 g3 e6 Bg2
d4 f5 g3 e6 Bg2 Nf6
d4 f5 g3 e6 Bg2 d5
d4 f5 g3 e6 Nf3
d4 f5 g3 e6 c4
d4 f5 g3 g6
d4 f5 g3 g6 Bg2
d4 f5 g3 g6 Bg2 Bg7
d4 f5 g3 g6 Bg2 Nf6
d4 f5 g3 g6 Nf3
d4 f5 g3 g6 h4
d4 f5 g3 g6 h4 Bg7
d4 f5 g3 g6 h4 Nf6
e4
e4 c5
e4 c5 Nc3
e4 c5 Nc3 Nc6
e4 c5 Nc3 Nc6 Bb5
e4 c5 Nc3 Nc6 Bb5 Na5
e4 c5 Nc3 Nc6 Bb5 Na5 Be2
e4 c5 Nc3 Nc6 Bb5 Na5 Nf3
e4 c5 Nc3 Nc6 Bb5 Na5 a4
e4 c5 Nc3 Nc6 Bb5 Na5 d4
e4 c5 Nc3 Nc6 Bb5 Na5 f4
e4 c5 Nc3 Nc6 Bb5 Nd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Ba4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 Nf6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 Nf6 O-O Qc7
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 Nf6 O-O a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 Nf6 e5
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6 d3
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6 d3 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 a6 d3 b5
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 Nf6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 Nf6 O-O a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 Nf6 O-O d5
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6 a4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6 a4 Ne7
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 e6 Nge2 a6 a4 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7 O-O d6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nf3 Bg7 O-O e6
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nge2
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nge2 Bg7
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nge2 Bg7 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nge2 Bg7 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Bc4 g6 Nge2 Bg7 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 b5
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 b5 Bd3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 b5 Bd5
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 b5 Bd5 Rb8
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6 d3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6 d3 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bc4 e6 d3 b5
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 Nc6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 Nc6 Be2
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 Nc6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 Nc6 O-O d6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 Nc6 O-O e6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 g6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 g6 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 g6 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 g6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 a6 Bd3 g6 O-O Bg7
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 Nf6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 Nf6 O-O Qc7
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 Nf6 O-O a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 Nf6 e5
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6 d3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6 d3 Nf6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 Bc4 a6 d3 b5
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O Ne7
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O Ne7 Nxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O Ne7 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O Ne7 Re1
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O a6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O a6 Bd3
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O a6 Bd3 Nc6
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O a6 Bd3 Ne7
e4 c5 Nc3 Nc6 Bb5 Nd4 Nf3 e6 O-O a6 Be2
e4 c5 Nc3 Nc6 Bb5 Nd4 a4
e4 c5 Nc3 Nc6 Bb5 d6
e4 c5 Nc3 Nc6 Bb5 d6 Bxc6+
e4 c5 Nc3 Nc6 Bb5 d6 Nf3
e4 c5 Nc3 Nc6 Bb5 d6 Nge2
e4 c5 Nc3 Nc6 Bb5 d6 d4
e4 c5 Nc3 Nc6 Bb5 d6 f4
e4 c5 Nc3 Nc6 Bb5 e6
e4 c5 Nc3 Nc6 Bb5 e6 Bxc6
e4 c5 Nc3 Nc6 Bb5 e6 Nf3
e4 c5 Nc3 Nc6 Bb5 g6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 Nge2
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 Nge2 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 Nge2 d6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 f4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 f4 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 Bg7 f4 d6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 d3 d6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 Bg7 Nf3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 Bg7 Nf3 Nh6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 Bg7 Nf3 d6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 Bg7 d3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 bxc6 f4 c4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Be3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Be3 b6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Be3 c4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 f4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 f4 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 f4 c4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 e5
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 e5 Be3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 e5 f4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 e5 f4 Qh4+
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 d3 e5 f4 exf4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 Bg7 Nf3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 Bg7 Nf3 Bg4
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 Bg7 Nf3 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 Bg7 d3
e4 c5 Nc3 Nc6 Bb5 g6 Bxc6 dxc6 f4 e5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 bxc6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 bxc6 O-O
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 bxc6 O-O d6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 bxc6 O-O e5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 bxc6 d3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 d3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 d3 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 d3 e5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 h3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 h3 Nf6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 Bxc6 dxc6 h3 e5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4 Ba4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4 Ba4 Qa5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4 Ba4 a6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4 Nxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O Nd4 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O e5
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O e5 a3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O e5 a3 Nge7
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O e5 d3
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Bg7 O-O e5 d3 Nge7
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7 Nxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7 O-O
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7 O-O d6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Bc4 Bg7 O-O e6
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Nxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Nxd4 cxd4
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Nxd4 cxd4 Ne2
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Nxd4 cxd4 Ne2 Bg7
e4 c5 Nc3 Nc6 Bb5 g6 Nf3 Nd4 Nxd4 cxd4 Ne2 a6
e4 c5 Nc3 Nc6 Bb5 g6 Nge2
e4 c5 Nc3 Nc6 Bb5 g6 f4
e4 c5 Nc3 Nc6 Nf3
e4 c5 Nc3 Nc6 Nf3 Nf6
e4 c5 Nc3 Nc6 Nf3 Nf6 Bb5
e4 c5 Nc3 Nc6 Nf3 Nf6 d4
e4 c5 Nc3 Nc6 Nf3 Nf6 e5
e4 c5 Nc3 Nc6 Nf3 Nf6 g3
e4 c5 Nc3 Nc6 Nf3 d6
e4 c5 Nc3 Nc6 Nf3 d6 Bb5
e4 c5 Nc3 Nc6 Nf3 d6 Bc4
e4 c5 Nc3 Nc6 Nf3 d6 d4
e4 c5 Nc3 Nc6 Nf3 d6 g3
e4 c5 Nc3 Nc6 Nf3 e5
e4 c5 Nc3 Nc6 Nf3 e5 Bb5
e4 c5 Nc3 Nc6 Nf3 e5 Bc4
e4 c5 Nc3 Nc6 Nf3 e6
e4 c5 Nc3 Nc6 Nf3 e6 Bb5
e4 c5 Nc3 Nc6 Nf3 e6 Be2
e4 c5 Nc3 Nc6 Nf3 e6 d4
e4 c5 Nc3 Nc6 Nf3 e6 g3
e4 c5 Nc3 Nc6 Nf3 g6
e4 c5 Nc3 Nc6 Nf3 g6 Bb5
e4 c5 Nc3 Nc6 Nf3 g6 Bc4
e4 c5 Nc3 Nc6 Nf3 g6 d4
e4 c5 Nc3 Nc6 Nf3 g6 g3
e4 c5 Nc3 Nc6 Nge2
e4 c5 Nc3 Nc6 Nge2 Nf6
e4 c5 Nc3 Nc6 Nge2 Nf6 d4
e4 c5 Nc3 Nc6 Nge2 Nf6 g3
e4 c5 Nc3 Nc6 Nge2 d6
e4 c5 Nc3 Nc6 Nge2 d6 d3
e4 c5 Nc3 Nc6 Nge2 d6 d4
e4 c5 Nc3 Nc6 Nge2 d6 g3
e4 c5 Nc3 Nc6 Nge2 e5
e4 c5 Nc3 Nc6 Nge2 e5 Nd5
e4 c5 Nc3 Nc6 Nge2 e5 Ng3
e4 c5 Nc3 Nc6 Nge2 e5 g3
e4 c5 Nc3 Nc6 Nge2 e6
e4 c5 Nc3 Nc6 Nge2 e6 d4
e4 c5 Nc3 Nc6 Nge2 e6 g3
e4 c5 Nc3 Nc6 Nge2 e6 h3
e4 c5 Nc3 Nc6 Nge2 g6
e4 c5 Nc3 Nc6 Nge2 g6 d3
e4 c5 Nc3 Nc6 Nge2 g6 d4
e4 c5 Nc3 Nc6 Nge2 g6 g3
e4 c5 Nc3 Nc6 f4
e4 c5 Nc3 Nc6 f4 d6
e4 c5 Nc3 Nc6 f4 d6 Bb5
e4 c5 Nc3 Nc6 f4 d6 Bc4
e4 c5 Nc3 Nc6 f4 d6 Nf3
e4 c5 Nc3 Nc6 f4 e6
e4 c5 Nc3 Nc6 f4 e6 Bb5
e4 c5 Nc3 Nc6 f4 e6 Bc4
e4 c5 Nc3 Nc6 f4 e6 Nf3
e4 c5 Nc3 Nc6 f4 g6
e4 c5 Nc3 Nc6 f4 g6 Bb5
e4 c5 Nc3 Nc6 f4 g6 Nf3
e4 c5 Nc3 Nc6 g3
e4 c5 Nc3 Nc6 g3 Rb8
e4 c5 Nc3 Nc6 g3 Rb8 Bg2
e4 c5 Nc3 Nc6 g3 Rb8 Nf3
e4 c5 Nc3 Nc6 g3 Rb8 Nge2
e4 c5 Nc3 Nc6 g3 Rb8 a4
e4 c5 Nc3 Nc6 g3 Rb8 f4
e4 c5 Nc3 Nc6 g3 d6
e4 c5 Nc3 Nc6 g3 d6 Bg2
e4 c5 Nc3 Nc6 g3 d6 d3
e4 c5 Nc3 Nc6 g3 e6
e4 c5 Nc3 Nc6 g3 e6 Bg2
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 Be7
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 Be7 O-O
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 Be7 O-O O-O
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 Be7 O-O d6
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 Be7 d4
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 d5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 d5 d3
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 d5 exd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 d5 exd5 Nxd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 Nge2 d5 exd5 exd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 Be7
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 Be7 Nge2
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 Be7 Nge2 O-O
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 Be7 Nge2 d5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 Be7 f4
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 d5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 d5 exd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 d5 exd5 Nxd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 d5 exd5 exd5
e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3 d5 f4
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 O-O
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 O-O Nge7
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 O-O d6
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 d3
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 d3 Nge7
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 Nge2 Bg7 d3 d6
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 Be3
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 Be3 Nd4
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 Be3 d6
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 f4
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 f4 Nge7
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 Bg7 f4 d6
e4 c5 Nc3 Nc6 g3 e6 Bg2 g6 d3 d6
e4 c5 Nc3 Nc6 g3 e6 Nge2
e4 c5 Nc3 Nc6 g3 g6
e4 c5 Nc3 Nc6 g3 g6 Bg2
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 O-O
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 O-O e5
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 O-O e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 d3
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 d3 e5
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 d6 d3 e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 O-O
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 O-O Nge7
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 O-O d6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 d3
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 d3 Nge7
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nge2 e6 d3 d6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 Rb8
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e5
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 Be3
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 Be3 Nd4
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 Be3 d6
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 f4
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 f4 Nge7
e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 f4 d6
e4 c5 Nc3 Nc6 g3 g6 d3
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 Nd4
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Bg2
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Bg2 Rb8
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Bg2 e6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Qd2
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Qd2 Rb8
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Be3 d6 Qd2 e5
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 Be3
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 Be3 Rb8
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 Be3 e6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 f4
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 f4 e5
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 d6 f4 e6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 Be3
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 Be3 Nd4
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 Be3 d6
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 f4
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 f4 Nge7
e4 c5 Nc3 Nc6 g3 g6 d3 Bg7 Bg2 e6 f4 d6
e4 c5 Nc3 Nc6 g3 g6 d3 d6
e4 c5 Nc3 a6
e4 c5 Nc3 a6 Nf3
e4 c5 Nc3 a6 Nf3 Nc6
e4 c5 Nc3 a6 Nf3 Nc6 a4
e4 c5 Nc3 a6 Nf3 Nc6 d4
e4 c5 Nc3 a6 Nf3 Nc6 g3
e4 c5 Nc3 a6 Nf3 b5
e4 c5 Nc3 a6 Nf3 b5 a3
e4 c5 Nc3 a6 Nf3 b5 a4
e4 c5 Nc3 a6 Nf3 b5 d3
e4 c5 Nc3 a6 Nf3 b5 d4
e4 c5 Nc3 a6 Nf3 b5 g3
e4 c5 Nc3 a6 Nf3 d6
e4 c5 Nc3 a6 Nf3 d6 Be2
e4 c5 Nc3 a6 Nf3 d6 a4
e4 c5 Nc3 a6 Nf3 d6 d4
e4 c5 Nc3 a6 Nf3 d6 e5
e4 c5 Nc3 a6 Nf3 d6 g3
e4 c5 Nc3 a6 Nf3 e6
e4 c5 Nc3 a6 Nf3 e6 Be2
e4 c5 Nc3 a6 Nf3 e6 a4
e4 c5 Nc3 a6 Nf3 e6 d4
e4 c5 Nc3 a6 Nf3 e6 g3
e4 c5 Nc3 a6 Nge2
e4 c5 Nc3 a6 Nge2 Nc6
e4 c5 Nc3 a6 Nge2 Nf6
e4 c5 Nc3 a6 Nge2 Nf6 d4
e4 c5 Nc3 a6 Nge2 Nf6 e5
e4 c5 Nc3 a6 Nge2 Nf6 g3
e4 c5 Nc3 a6 Nge2 b5
e4 c5 Nc3 a6 Nge2 b5 d4
e4 c5 Nc3 a6 Nge2 b5 g3
e4 c5 Nc3 a6 Nge2 d6
e4 c5 Nc3 a6 Nge2 d6 a4
e4 c5 Nc3 a6 Nge2 d6 d4
e4 c5 Nc3 a6 Nge2 d6 f4
e4 c5 Nc3 a6 Nge2 d6 g3
e4 c5 Nc3 a6 Nge2 e6
e4 c5 Nc3 a6 Nge2 e6 a4
e4 c5 Nc3 a6 Nge2 e6 d4
e4 c5 Nc3 a6 Nge2 e6 g3
e4 c5 Nc3 a6 a4
e4 c5 Nc3 a6 a4 Nc6
e4 c5 Nc3 a6 a4 Nc6 Bc4
e4 c5 Nc3 a6 a4 Nc6 Nf3
e4 c5 Nc3 a6 a4 Nc6 Nge2
e4 c5 Nc3 a6 a4 Nc6 f4
e4 c5 Nc3 a6 a4 Nc6 g3
e4 c5 Nc3 a6 a4 b6
e4 c5 Nc3 a6 a4 d6
e4 c5 Nc3 a6 a4 e6
e4 c5 Nc3 a6 a4 e6 Bc4
e4 c5 Nc3 a6 a4 e6 Nf3
e4 c5 Nc3 a6 a4 e6 Nge2
e4 c5 Nc3 a6 a4 e6 f4
e4 c5 Nc3 a6 a4 e6 g3
e4 c5 Nc3 a6 a4 g6
e4 c5 Nc3 a6 f4
e4 c5 Nc3 a6 f4 Nc6
e4 c5 Nc3 a6 f4 b5
e4 c5 Nc3 a6 f4 b5 Nf3
e4 c5 Nc3 a6 f4 b5 a4
e4 c5 Nc3 a6 f4 b5 d3
e4 c5 Nc3 a6 f4 b5 d4
e4 c5 Nc3 a6 f4 b5 g3
e4 c5 Nc3 a6 f4 d6
e4 c5 Nc3 a6 f4 e6
e4 c5 Nc3 a6 f4 e6 Nf3
e4 c5 Nc3 a6 f4 e6 a4
e4 c5 Nc3 a6 f4 e6 d3
e4 c5 Nc3 a6 f4 e6 d4
e4 c5 Nc3 a6 f4 e6 g3
e4 c5 Nc3 a6 g3
e4 c5 Nc3 a6 g3 Nc6
e4 c5 Nc3 a6 g3 Nc6 Bg2
e4 c5 Nc3 a6 g3 Nc6 Nge2
e4 c5 Nc3 a6 g3 b5
e4 c5 Nc3 a6 g3 b5 Bg2
e4 c5 Nc3 a6 g3 b5 a3
e4 c5 Nc3 a6 g3 d6
e4 c5 Nc3 a6 g3 d6 Bg2
e4 c5 Nc3 a6 g3 e6
e4 c5 Nc3 a6 g3 g6
e4 c5 Nc3 d6
e4 c5 Nc3 d6 Nf3
e4 c5 Nc3 d6 Nf3 Nc6
e4 c5 Nc3 d6 Nf3 Nc6 Bb5
e4 c5 Nc3 d6 Nf3 Nc6 Bc4
e4 c5 Nc3 d6 Nf3 Nc6 d4
e4 c5 Nc3 d6 Nf3 Nc6 g3
e4 c5 Nc3 d6 Nf3 Nf6
e4 c5 Nc3 d6 Nf3 Nf6 Bb5+
e4 c5 Nc3 d6 Nf3 Nf6 Bc4
e4 c5 Nc3 d6 Nf3 Nf6 d4
e4 c5 Nc3 d6 Nf3 Nf6 e5
e4 c5 Nc3 d6 Nf3 Nf6 g3
e4 c5 Nc3 d6 Nf3 a6
e4 c5 Nc3 d6 Nf3 a6 Be2
e4 c5 Nc3 d6 Nf3 a6 a4
e4 c5 Nc3 d6 Nf3 a6 d4
e4 c5 Nc3 d6 Nf3 a6 e5
e4 c5 Nc3 d6 Nf3 a6 g3
e4 c5 Nc3 d6 Nf3 e5
e4 c5 Nc3 d6 Nf3 e5 Bb5+
e4 c5 Nc3 d6 Nf3 e5 Bc4
e4 c5 Nc3 d6 Nf3 e5 Nd5
e4 c5 Nc3 d6 Nf3 e5 a4
e4 c5 Nc3 d6 Nf3 e5 g3
e4 c5 Nc3 d6 Nf3 e6
e4 c5 Nc3 d6 Nf3 e6 Bb5+
e4 c5 Nc3 d6 Nf3 e6 d4
e4 c5 Nc3 d6 Nf3 e6 g3
e4 c5 Nc3 d6 Nge2
e4 c5 Nc3 d6 Nge2 Nc6
e4 c5 Nc3 d6 Nge2 Nc6 d3
e4 c5 Nc3 d6 Nge2 Nc6 d4
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bc4
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bc4 Qb6
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bc4 e6
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bg5
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bg5 Bd7
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 Nf6 Bg5 e6
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf3
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf3 Be7
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf3 Nf6
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf5
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf5 Bxf5
e4 c5 Nc3 d6 Nge2 Nc6 d4 cxd4 Nxd4 e5 Nf5 Nf6
e4 c5 Nc3 d6 Nge2 Nc6 g3
e4 c5 Nc3 d6 Nge2 Nc6 g3 e5
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 O-O
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 O-O e5
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 O-O e6
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 d3
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 d3 e5
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 Bg2 Bg7 d3 e6
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4 Bg4
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4 cxd4 Nxd4
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4 cxd4 Nxd4 Bg7
e4 c5 Nc3 d6 Nge2 Nc6 g3 g6 d4 cxd4 Nxd4 Nf6
e4 c5 Nc3 d6 Nge2 Nf6
e4 c5 Nc3 d6 Nge2 Nf6 d4
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bc4
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bc4 Qb6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bc4 e6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bg5
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bg5 Bd7
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 Nc6 Bg5 e6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Be3
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Be3 e5
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Be3 e6
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Bg5
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Bg5 Nbd7
e4 c5 Nc3 d6 Nge2 Nf6 d4 cxd4 Nxd4 a6 Bg5 e6
e4 c5 Nc3 d6 Nge2 Nf6 g3
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6 O-O
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6 O-O Be7
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6 O-O a6
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 e6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 g6
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 g6 O-O
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 g6 O-O Bg7
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 g6 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 Bg2 g6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 Nc6 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7 O-O
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7 O-O Nc6
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7 O-O O-O
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Bg7 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Nc6
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Nc6 O-O
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Nc6 O-O Bg7
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Nc6 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 Bg2 Nc6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 d4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 d4 cxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 d4 cxd4 Nxd4
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 d4 cxd4 Nxd4 Bg7
e4 c5 Nc3 d6 Nge2 Nf6 g3 g6 d4 cxd4 Nxd4 Nc6
e4 c5 Nc3 d6 Nge2 Nf6 h3
e4 c5 Nc3 d6 Nge2 a6
e4 c5 Nc3 d6 Nge2 a6 a4
e4 c5 Nc3 d6 Nge2 a6 d4
e4 c5 Nc3 d6 Nge2 a6 f4
e4 c5 Nc3 d6 Nge2 a6 g3
e4 c5 Nc3 d6 Nge2 e5
e4 c5 Nc3 d6 Nge2 e5 Nd5
e4 c5 Nc3 d6 Nge2 e5 Ng3
e4 c5 Nc3 d6 Nge2 e5 g3
e4 c5 Nc3 d6 Nge2 g6
e4 c5 Nc3 d6 Nge2 g6 d4
e4 c5 Nc3 d6 Nge2 g6 g3
e4 c5 Nc3 d6 d4
e4 c5 Nc3 d6 d4 cxd4
e4 c5 Nc3 d6 d4 cxd4 Qxd4
e4 c5 Nc3 d6 f4
e4 c5 Nc3 d6 f4 Nc6
e4 c5 Nc3 d6 f4 Nc6 Bb5
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Bxc6
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 e6
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 g6
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 g6 Bc4
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 g6 Bc4 Bg7
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 g6 O-O
e4 c5 Nc3 d6 f4 Nc6 Bb5 Bd7 Nf3 g6 O-O Bg7
e4 c5 Nc3 d6 f4 Nc6 Bb5 g6
e4 c5 Nc3 d6 f4 Nc6 Bc4
e4 c5 Nc3 d6 f4 Nc6 Nf3
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 Bd7
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 Bd7 O-O
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 Bd7 O-O a6
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 Bd7 O-O e6
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 Bd7 e5
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bb5 e6
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bc4
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bc4 Bg4
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bc4 e6
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bc4 e6 O-O
e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 Bc4 e6 d3
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7 Bc4
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7 Bc4 Bg7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7 O-O
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7 O-O Bg7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7 Bxc6+
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7 Bxc6+ bxc6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7 O-O
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7 O-O Bd7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bg7 O-O e6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 O-O
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 O-O Nf6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 O-O e6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 d3
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 d3 Nf6
e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bc4 Bg7 d3 e6
e4 c5 Nc3 d6 f4 Nf6
e4 c5 Nc3 d6 f4 Nf6 Bb5+
e4 c5 Nc3 d6 f4 Nf6 Nf3
e4 c5 Nc3 d6 f4 a6
e4 c5 Nc3 d6 f4 a6 Nf3
e4 c5 Nc3 d6 f4 a6 a4
e4 c5 Nc3 d6 f4 a6 d4
e4 c5 Nc3 d6 f4 a6 g3
e4 c5 Nc3 d6 f4 e6
e4 c5 Nc3 d6 f4 e6 Nf3
e4 c5 Nc3 d6 f4 g6
e4 c5 Nc3 d6 f4 g6 Nf3
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7 Bc4
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7 Bc4 Nc6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7 Bc4 e6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7 Bxd7+
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Bd7 Bxd7+ Qxd7
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6 Bxc6+
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6 Bxc6+ bxc6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6 O-O
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6 O-O Bd7
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bb5+ Nc6 O-O e6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 O-O
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 O-O Nf6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 O-O e6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 d3
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 d3 Nf6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 Nc6 d3 e6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 e6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 e6 O-O
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 e6 O-O Nc6
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 e6 O-O Ne7
e4 c5 Nc3 d6 f4 g6 Nf3 Bg7 Bc4 e6 d4
e4 c5 Nc3 d6 f4 g6 d4
e4 c5 Nc3 d6 f4 g6 d4 cxd4
e4 c5 Nc3 d6 f4 g6 d4 cxd4 Qxd4
e4 c5 Nc3 d6 f4 g6 d4 cxd4 Qxd4 Nf6
e4 c5 Nc3 d6 f4 g6 d4 cxd4 Qxd4 Nf6 Bd3
e4 c5 Nc3 d6 f4 g6 d4 cxd4 Qxd4 Nf6 e5
e4 c5 Nc3 d6 f4 g6 d4 cxd4 Qxd4 Nf6 e5 Nc6
e4 c5 Nc3 d6 g3
e4 c5 Nc3 d6 g3 Nc6
e4 c5 Nc3 d6 g3 Nc6 Bg2
e4 c5 Nc3 d6 g3 Nc6 d3
e4 c5 Nc3 d6 g3 Nf6
e4 c5 Nc3 d6 g3 Nf6 Bg2
e4 c5 Nc3 d6 g3 g6
e4 c5 Nc3 d6 g3 g6 Bg2
e4 c5 Nc3 d6 g3 g6 Nge2
e4 c5 Nc3 d6 g3 g6 d3
e4 c5 Nc3 e6
e4 c5 Nc3 e6 Nf3
e4 c5 Nc3 e6 Nf3 Nc6
e4 c5 Nc3 e6 Nf3 Nc6 Bb5
e4 c5 Nc3 e6 Nf3 Nc6 Be2
e4 c5 Nc3 e6 Nf3 Nc6 d4
e4 c5 Nc3 e6 Nf3 Nc6 g3
e4 c5 Nc3 e6 Nf3 a6
e4 c5 Nc3 e6 Nf3 a6 Be2
e4 c5 Nc3 e6 Nf3 a6 a4
e4 c5 Nc3 e6 Nf3 a6 d4
e4 c5 Nc3 e6 Nf3 a6 g3
e4 c5 Nc3 e6 Nf3 d6
e4 c5 Nc3 e6 Nf3 d6 Bb5+
e4 c5 Nc3 e6 Nf3 d6 d4
e4 c5 Nc3 e6 Nf3 d6 g3
e4 c5 Nc3 e6 Nge2
e4 c5 Nc3 e6 Nge2 Nc6
e4 c5 Nc3 e6 Nge2 Nc6 d4
e4 c5 Nc3 e6 Nge2 Nc6 g3
e4 c5 Nc3 e6 Nge2 Nc6 h3
e4 c5 Nc3 e6 Nge2 Nf6
e4 c5 Nc3 e6 Nge2 Nf6 d4
e4 c5 Nc3 e6 Nge2 Nf6 g3
e4 c5 Nc3 e6 Nge2 a6
e4 c5 Nc3 e6 Nge2 a6 a4
e4 c5 Nc3 e6 Nge2 a6 d4
e4 c5 Nc3 e6 Nge2 a6 g3
e4 c5 Nc3 e6 Nge2 d5
e4 c5 Nc3 e6 Nge2 d5 d4
e4 c5 Nc3 e6 Nge2 d5 exd5
e4 c5 Nc3 e6 Nge2 d6
e4 c5 Nc3 e6 Nge2 d6 d4
e4 c5 Nc3 e6 Nge2 d6 g3
e4 c5 Nc3 e6 d4
e4 c5 Nc3 e6 d4 cxd4
e4 c5 Nc3 e6 d4 cxd4 Qxd4
e4 c5 Nc3 e6 f4
e4 c5 Nc3 e6 f4 Nc6
e4 c5 Nc3 e6 f4 Nc6 Bb5
e4 c5 Nc3 e6 f4 Nc6 Bc4
e4 c5 Nc3 e6 f4 Nc6 Nf3
e4 c5 Nc3 e6 f4 Ne7
e4 c5 Nc3 e6 f4 a6
e4 c5 Nc3 e6 f4 a6 Nf3
e4 c5 Nc3 e6 f4 a6 a4
e4 c5 Nc3 e6 f4 a6 d3
e4 c5 Nc3 e6 f4 a6 d4
e4 c5 Nc3 e6 f4 a6 g3
e4 c5 Nc3 e6 f4 d5
e4 c5 Nc3 e6 f4 d5 Bb5+
e4 c5 Nc3 e6 f4 d5 Nf3
e4 c5 Nc3 e6 f4 d5 d3
e4 c5 Nc3 e6 f4 d5 e5
e4 c5 Nc3 e6 f4 d5 exd5
e4 c5 Nc3 e6 f4 d6
e4 c5 Nc3 e6 g3
e4 c5 Nc3 e6 g3 Nc6
e4 c5 Nc3 e6 g3 Nc6 Bg2
e4 c5 Nc3 e6 g3 Nc6 Nge2
e4 c5 Nc3 e6 g3 a6
e4 c5 Nc3 e6 g3 a6 Bg2
e4 c5 Nc3 e6 g3 a6 a4
e4 c5 Nc3 e6 g3 d5
e4 c5 Nc3 e6 g3 d5 Bg2
e4 c5 Nc3 e6 g3 d5 d3
e4 c5 Nc3 e6 g3 d5 exd5
e4 c5 Nc3 g6
e4 c5 Nc3 g6 Nf3
e4 c5 Nc3 g6 Nf3 Bg7
e4 c5 Nc3 g6 Nf3 Bg7 Bc4
e4 c5 Nc3 g6 Nf3 Bg7 d3
e4 c5 Nc3 g6 Nf3 Bg7 d4
e4 c5 Nc3 g6 Nf3 Bg7 g3
e4 c5 Nc3 g6 Nf3 Bg7 h4
e4 c5 Nc3 g6 Nf3 Nc6
e4 c5 Nc3 g6 Nge2
e4 c5 Nc3 g6 Nge2 Bg7
e4 c5 Nc3 g6 Nge2 Bg7 d4
e4 c5 Nc3 g6 Nge2 Bg7 g3
e4 c5 Nc3 g6 d4
e4 c5 Nc3 g6 d4 Bg7
e4 c5 Nc3 g6 d4 Bg7 Be3
e4 c5 Nc3 g6 d4 Bg7 Nf3
e4 c5 Nc3 g6 d4 Bg7 Nge2
e4 c5 Nc3 g6 d4 Bg7 d5
e4 c5 Nc3 g6 d4 Bg7 dxc5
e4 c5 Nc3 g6 d4 cxd4
e4 c5 Nc3 g6 d4 cxd4 Qxd4
e4 c5 Nc3 g6 f4
e4 c5 Nc3 g6 f4 Bg7
e4 c5 Nc3 g6 f4 Bg7 Nf3
e4 c5 Nc3 g6 f4 Bg7 g3
e4 c5 Nc3 g6 f4 Nc6
e4 c5 Nc3 g6 g3
e4 c5 Nc3 g6 g3 Bg7
e4 c5 Nc3 g6 g3 Bg7 Bg2
e4 c5 Nc3 g6 g3 Bg7 d3
e4 c5 Nc3 g6 g3 Nc6
e4 c5 Nc3 g6 g3 Nc6 Bg2
e4 c5 Nc3 g6 g3 Nc6 d3
e4 c5 Nf3
e4 c5 Nf3 Nc6
e4 c5 Nf3 Nc6 Bb5
e4 c5 Nf3 Nc6 Bb5 Nf6
e4 c5 Nf3 Nc6 Bb5 Nf6 Bxc6
e4 c5 Nf3 Nc6 Bb5 Nf6 Nc3
e4 c5 Nf3 Nc6 Bb5 Nf6 Qe2
e4 c5 Nf3 Nc6 Bb5 Nf6 d3
e4 c5 Nf3 Nc6 Bb5 Nf6 e5
e4 c5 Nf3 Nc6 Bb5 d6
e4 c5 Nf3 Nc6 Bb5 d6 Bxc6+
e4 c5 Nf3 Nc6 Bb5 d6 O-O
e4 c5 Nf3 Nc6 Bb5 d6 c3
e4 c5 Nf3 Nc6 Bb5 d6 d4
e4 c5 Nf3 Nc6 Bb5 e5
e4 c5 Nf3 Nc6 Bb5 e5 Bxc6
e4 c5 Nf3 Nc6 Bb5 e5 Nc3
e4 c5 Nf3 Nc6 Bb5 e5 O-O
e4 c5 Nf3 Nc6 Bb5 e5 c3
e4 c5 Nf3 Nc6 Bb5 e6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 Bb2
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 Bb2 Ng6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 Bb2 d6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 O-O
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 O-O Ng6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 Ne7 O-O d6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 f6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 f6 O-O
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 f6 O-O Ne7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 f6 O-O Nh6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 b3 f6 d3
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Nbd2
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Nbd2 Ng6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Nbd2 f6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Qe2
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Qe2 Ng6
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Ne7 Qe2 Qc7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 O-O
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 O-O Ne7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 O-O e5
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 Qe2
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 Qe2 Ne7
e4 c5 Nf3 Nc6 Bb5 e6 Bxc6 bxc6 d3 Qc7 Qe2 e5
e4 c5 Nf3 Nc6 Bb5 e6 O-O
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4 Bf1
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4 Bf1 Nec6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4 Bf1 Nxf3+
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4 Nxd4
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 Nd4 Nxd4 cxd4
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bf1
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bf1 Ng6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bf1 d5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bxc6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bxc6 Nxc6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bxc6 bxc6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6 Ba4
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6 Ba4 b5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6 Ba4 c4
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6 Be2
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 a6 Be2 d5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 d5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 d5 e5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 d5 exd5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 d5 exd5 Nxd5
e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 c3 d5 exd5 Qxd5
e4 c5 Nf3 Nc6 Bb5 e6 b3
e4 c5 Nf3 Nc6 Bb5 e6 c3
e4 c5 Nf3 Nc6 Bb5 g6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 Re1
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 Re1 Nh6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 Re1 Qc7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 c3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 c3 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 O-O Bg7 c3 Nh6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 Bg7 O-O
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 Bg7 dxc5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 Bg7 dxc5 Ba6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 Bg7 dxc5 Qa5+
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 cxd4
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 cxd4 Qxd4
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 cxd4 Qxd4 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 d4 cxd4 Qxd4 f6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Nc3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Nc3 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 Nc3 e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 h3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 h3 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 h3 e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 O-O
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 O-O Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 O-O e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 h3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 h3 Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Qc7 h3 e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 O-O
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 O-O Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 O-O e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 d3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 d3 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7 d3 e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 e5
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 e5 O-O
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 e5 d3
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 e5 d3 Bg7
e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 e5 d3 f6
e4 c5 Nf3 Nc6 Bb5 g6 O-O
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 c3
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 c3 O-O
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 c3 a6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 e5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 e5 Nd5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 e5 Ng4
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 bxc6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 c3
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 c3 Nge7
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 Re1
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 Re1 O-O
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 Re1 a6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 e5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 e5 Nd5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d3
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d3 Nge7
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d3 a6
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d4
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d4 cxd4
e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d4 exd4
e4 c5 Nf3 Nc6 Bb5 g6 c3
e4 c5 Nf3 Nc6 Nc3
e4 c5 Nf3 Nc6 Nc3 Nf6
e4 c5 Nf3 Nc6 Nc3 Nf6 Bb5
e4 c5 Nf3 Nc6 Nc3 Nf6 d4
e4 c5 Nf3 Nc6 Nc3 Nf6 e5
e4 c5 Nf3 Nc6 Nc3 Nf6 g3
e4 c5 Nf3 Nc6 Nc3 d6
e4 c5 Nf3 Nc6 Nc3 d6 Bb5
e4 c5 Nf3 Nc6 Nc3 d6 Bc4
e4 c5 Nf3 Nc6 Nc3 d6 d4
e4 c5 Nf3 Nc6 Nc3 d6 g3
e4 c5 Nf3 Nc6 Nc3 e5
e4 c5 Nf3 Nc6 Nc3 e5 Bb5
e4 c5 Nf3 Nc6 Nc3 e5 Bc4
e4 c5 Nf3 Nc6 Nc3 e6
e4 c5 Nf3 Nc6 Nc3 e6 Bb5
e4 c5 Nf3 Nc6 Nc3 e6 Be2
e4 c5 Nf3 Nc6 Nc3 e6 d4
e4 c5 Nf3 Nc6 Nc3 e6 g3
e4 c5 Nf3 Nc6 Nc3 g6
e4 c5 Nf3 Nc6 Nc3 g6 Bb5
e4 c5 Nf3 Nc6 Nc3 g6 Bc4
e4 c5 Nf3 Nc6 Nc3 g6 d4
e4 c5 Nf3 Nc6 Nc3 g6 g3
e4 c5 Nf3 Nc6 c3
e4 c5 Nf3 Nc6 c3 Nf6
e4 c5 Nf3 Nc6 c3 Nf6 Bd3
e4 c5 Nf3 Nc6 c3 Nf6 d3
e4 c5 Nf3 Nc6 c3 Nf6 e5
e4 c5 Nf3 Nc6 c3 d5
e4 c5 Nf3 Nc6 c3 d5 d3
e4 c5 Nf3 Nc6 c3 d5 e5
e4 c5 Nf3 Nc6 c3 d5 exd5
e4 c5 Nf3 Nc6 c3 d6
e4 c5 Nf3 Nc6 c3 d6 Bc4
e4 c5 Nf3 Nc6 c3 d6 Bd3
e4 c5 Nf3 Nc6 c3 d6 Be2
e4 c5 Nf3 Nc6 c3 d6 d4
e4 c5 Nf3 Nc6 c3 d6 h3
e4 c5 Nf3 Nc6 c3 e5
e4 c5 Nf3 Nc6 c3 e5 Bb5
e4 c5 Nf3 Nc6 c3 e5 Bc4
e4 c5 Nf3 Nc6 c3 e5 d4
e4 c5 Nf3 Nc6 c3 e6
e4 c5 Nf3 Nc6 c3 e6 Bb5
e4 c5 Nf3 Nc6 c3 e6 Be2
e4 c5 Nf3 Nc6 c3 e6 d3
e4 c5 Nf3 Nc6 c3 e6 d4
e4 c5 Nf3 Nc6 d4
e4 c5 Nf3 Nc6 d4 cxd4
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 Qb6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 e6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 Bd7
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 e6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Nb3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Nb3 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Nb3 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc2
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc2 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc2 d6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 Nxd4
e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 d6
e4 c5 Nf3 d6
e4 c5 Nf3 d6 Bb5+
e4 c5 Nf3 d6 Bb5+ Bd7
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Qe2
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Qe2 Rc8
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Qe2 e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Re1
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Re1 e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6 Re1 g6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 Qe2
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 Qe2 Be7
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 Qe2 Ngf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 b3
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 b3 Be7
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O e6 b3 Ngf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ne5
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ne5 Nxe5
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ne5 O-O
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ngf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ngf6 Nc3
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ngf6 Nc3 e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 c4 Ngf6 Nc3 g6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 d5
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c4 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c4 g6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Qe2
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Qe2 Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Qe2 e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Re1
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Re1 Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Re1 e6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 g6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 d4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 d4 Qg4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nf6 Nc3
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nf6 Nc3 Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nf6 Nc3 g6
e4 c5 Nf3 d6 Bb5+ Bd7 a4
e4 c5 Nf3 d6 Bb5+ Bd7 c4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6 O-O
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6 O-O e5
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6 O-O g6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6 d4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 Nf6 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 e5
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 e5 a3
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 e5 d3
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 e5 d3 Be7
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 Nc3 e5 d3 Nge7
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4 cxd4 Bxc6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4 cxd4 Nxd4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4 cxd4 Nxd4 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nc6 d4 cxd4 Nxd4 g6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 a6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 a6 Bxd7+ Nbxd7
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 a6 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 g6
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 g6 O-O
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 g6 O-O Bg7
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 g6 d4
e4 c5 Nf3 d6 Bb5+ Bd7 c4 Nf6 Nc3 g6 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Nc6
e4 c5 Nf3 d6 Bb5+ Nc6 Bxc6+
e4 c5 Nf3 d6 Bb5+ Nc6 O-O
e4 c5 Nf3 d6 Bb5+ Nc6 c3
e4 c5 Nf3 d6 Bb5+ Nc6 d4
e4 c5 Nf3 d6 Bb5+ Nd7
e4 c5 Nf3 d6 Bb5+ Nd7 Ba4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bd3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bd3 b5
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bd3 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bf1
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bf1 b6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 a6 Bf1 e5
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 e6 c3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 e6 c3 Be7
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 e6 c3 a6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 Re1 e6 d4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 a6 Bxd7+ Nxd7
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 a6 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 cxd4 Qxd4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 cxd4 Qxd4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O Nf6 d4 cxd4 Qxd4 e5
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 Re1
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 Re1 b5
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 Re1 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 c3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 c3 b5
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 Ngf6 c3 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 g6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 g6 Re1
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 g6 c3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bd3 g6 c3 Bg7
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 c3
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 c3 Nf6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 c3 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 d4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Bxd7 d4 e6
e4 c5 Nf3 d6 Bb5+ Nd7 O-O a6 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bb5+ Nd7 a4
e4 c5 Nf3 d6 Bb5+ Nd7 c3
e4 c5 Nf3 d6 Bb5+ Nd7 d4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 a6 Bxd7+ Nxd7
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 cxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 cxd4 Qxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 cxd4 Qxd4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 cxd4 Qxd4 e5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O a6 Bxd7+ Nxd7
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O a6 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O cxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O cxd4 Qxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O cxd4 Qxd4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 O-O cxd4 Qxd4 e5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 Bd3
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 Bd3 Nc5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 Bd3 g6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 O-O
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 O-O a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 Nf6 O-O g6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 a6 Bd3
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 a6 Bd3 Ngf6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Nxd4 a6 Bd3 g6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Bg5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Bg5 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Bg5 e6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Nc3
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Nc3 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 Nf6 Nc3 e5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Be2
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Be2 Ngf6
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Be2 e5
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Bxd7+
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Bxd7+ Bxd7
e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Bxd7+ Qxd7
e4 c5 Nf3 d6 Bc4
e4 c5 Nf3 d6 Bc4 Nc6
e4 c5 Nf3 d6 Bc4 Nc6 O-O
e4 c5 Nf3 d6 Bc4 Nc6 c3
e4 c5 Nf3 d6 Bc4 Nc6 d3
e4 c5 Nf3 d6 Bc4 Nc6 d4
e4 c5 Nf3 d6 Bc4 Nc6 h3
e4 c5 Nf3 d6 Bc4 Nf6
e4 c5 Nf3 d6 Bc4 Nf6 Nc3
e4 c5 Nf3 d6 Bc4 Nf6 Qe2
e4 c5 Nf3 d6 Bc4 Nf6 c3
e4 c5 Nf3 d6 Bc4 Nf6 d3
e4 c5 Nf3 d6 Bc4 Nf6 e5
e4 c5 Nf3 d6 Bc4 e6
e4 c5 Nf3 d6 Bc4 e6 Bb3
e4 c5 Nf3 d6 Bc4 e6 O-O
e4 c5 Nf3 d6 Bc4 e6 Qe2
e4 c5 Nf3 d6 Bc4 e6 d3
e4 c5 Nf3 d6 Bc4 e6 d4
e4 c5 Nf3 d6 Nc3
e4 c5 Nf3 d6 Nc3 Nc6
e4 c5 Nf3 d6 Nc3 Nc6 Bb5
e4 c5 Nf3 d6 Nc3 Nc6 Bc4
e4 c5 Nf3 d6 Nc3 Nc6 d4
e4 c5 Nf3 d6 Nc3 Nc6 g3
e4 c5 Nf3 d6 Nc3 Nf6
e4 c5 Nf3 d6 Nc3 Nf6 Bb5+
e4 c5 Nf3 d6 Nc3 Nf6 Bc4
e4 c5 Nf3 d6 Nc3 Nf6 d4
e4 c5 Nf3 d6 Nc3 Nf6 e5
e4 c5 Nf3 d6 Nc3 Nf6 g3
e4 c5 Nf3 d6 Nc3 a6
e4 c5 Nf3 d6 Nc3 a6 Be2
e4 c5 Nf3 d6 Nc3 a6 a4
e4 c5 Nf3 d6 Nc3 a6 d4
e4 c5 Nf3 d6 Nc3 a6 e5
e4 c5 Nf3 d6 Nc3 a6 g3
e4 c5 Nf3 d6 Nc3 e5
e4 c5 Nf3 d6 Nc3 e5 Bb5+
e4 c5 Nf3 d6 Nc3 e5 Bc4
e4 c5 Nf3 d6 Nc3 e5 Nd5
e4 c5 Nf3 d6 Nc3 e5 a4
e4 c5 Nf3 d6 Nc3 e5 g3
e4 c5 Nf3 d6 Nc3 e6
e4 c5 Nf3 d6 Nc3 e6 Bb5+
e4 c5 Nf3 d6 Nc3 e6 d4
e4 c5 Nf3 d6 Nc3 e6 g3
e4 c5 Nf3 d6 c3
e4 c5 Nf3 d6 c3 Nf6
e4 c5 Nf3 d6 c3 Nf6 Bc4
e4 c5 Nf3 d6 c3 Nf6 Bd3
e4 c5 Nf3 d6 c3 Nf6 Be2
e4 c5 Nf3 d6 c3 Nf6 d3
e4 c5 Nf3 d6 c3 Nf6 h3
e4 c5 Nf3 d6 d4
e4 c5 Nf3 d6 d4 Nf6
e4 c5 Nf3 d6 d4 Nf6 Bb5+
e4 c5 Nf3 d6 d4 Nf6 Nc3
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bc4
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bc4 Qb6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bc4 e6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bg5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bg5 Bd7
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 Nc6 Bg5 e6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Bg5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Bg5 Nbd7
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Bg5 e6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Bb5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Bb5 Bd7
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Bb5 Nd7
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Qd3
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Qd3 a6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 Nc6 Qd3 g6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6 Bg5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6 Bg5 Nbd7
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6 Bg5 Nc6
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6 e5
e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Qxd4 a6 e5 Nc6
e4 c5 Nf3 d6 d4 Nf6 dxc5
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6 Be3
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6 Be3 Nxd6
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6 Be3 e5
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6 dxe7
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nc6 dxe7 Qxd1+
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nxd6
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nxd6 Bf4
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nxd6 Nc3
e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ Nc3
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ Nc3 Nxe4
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ c3
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ c3 Qxc5
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ c3 Qxc5 Bd3
e4 c5 Nf3 d6 d4 Nf6 dxc5 Qa5+ c3 Qxc5 Be3
e4 c5 Nf3 d6 d4 cxd4
e4 c5 Nf3 d6 d4 cxd4 Nxd4
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4 Qb6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4 e6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 Bd7
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 Nbd7
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6
e4 c5 Nf3 d6 d4 cxd4 Qxd4
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Bxc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Bxc6 Bxc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Bxc6 bxc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Qd3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Qd3 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Qd3 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 a6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 a6 Bxc6+
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 a6 Bxc6+ bxc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Be2
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Be2 e6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Be2 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 h3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 h3 e6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 h3 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 Be2
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 Be2 Bg7
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 Be2 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 h3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 h3 Bg7
e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Qe3 g6 h3 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6 Qb6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6 Qb6 Qxb6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6 Qd2
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6 Qd2 Bg4
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nc6 Qd2 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nf6 Nc3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nf6 Nc3 Nbd7
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 Be3 Nf6 Nc3 Nc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qd2
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qd2 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qd2 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qe3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qe3 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nc6 Qe3 g6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nf6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nf6 Nc3
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nf6 Nc3 Nc6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nf6 Nc3 e6
e4 c5 Nf3 d6 d4 cxd4 Qxd4 a6 c4 Nf6 h3
e4 c5 Nf3 e6
e4 c5 Nf3 e6 Nc3
e4 c5 Nf3 e6 Nc3 Nc6
e4 c5 Nf3 e6 Nc3 Nc6 Bb5
e4 c5 Nf3 e6 Nc3 Nc6 Be2
e4 c5 Nf3 e6 Nc3 Nc6 d4
e4 c5 Nf3 e6 Nc3 Nc6 g3
e4 c5 Nf3 e6 Nc3 a6
e4 c5 Nf3 e6 Nc3 a6 Be2
e4 c5 Nf3 e6 Nc3 a6 a4
e4 c5 Nf3 e6 Nc3 a6 d4
e4 c5 Nf3 e6 Nc3 a6 g3
e4 c5 Nf3 e6 Nc3 d6
e4 c5 Nf3 e6 Nc3 d6 Bb5+
e4 c5 Nf3 e6 Nc3 d6 d4
e4 c5 Nf3 e6 Nc3 d6 g3
e4 c5 Nf3 e6 b3
e4 c5 Nf3 e6 b3 Nc6
e4 c5 Nf3 e6 b3 Nc6 Bb2
e4 c5 Nf3 e6 b3 Nc6 Bb5
e4 c5 Nf3 e6 b3 Nf6
e4 c5 Nf3 e6 b3 Nf6 Nc3
e4 c5 Nf3 e6 b3 Nf6 e5
e4 c5 Nf3 e6 b3 a6
e4 c5 Nf3 e6 b3 a6 Bb2
e4 c5 Nf3 e6 b3 a6 c4
e4 c5 Nf3 e6 b3 a6 g3
e4 c5 Nf3 e6 b3 b6
e4 c5 Nf3 e6 b3 b6 Bb2
e4 c5 Nf3 e6 b3 b6 Bd3
e4 c5 Nf3 e6 b3 b6 c4
e4 c5 Nf3 e6 b3 b6 d4
e4 c5 Nf3 e6 b3 d6
e4 c5 Nf3 e6 b3 d6 Bb2
e4 c5 Nf3 e6 b3 d6 Bb5+
e4 c5 Nf3 e6 b3 d6 c4
e4 c5 Nf3 e6 b3 d6 d4
e4 c5 Nf3 e6 c3
e4 c5 Nf3 e6 c3 Nc6
e4 c5 Nf3 e6 c3 Nc6 Bb5
e4 c5 Nf3 e6 c3 Nc6 Be2
e4 c5 Nf3 e6 c3 Nc6 d3
e4 c5 Nf3 e6 c3 Nc6 d4
e4 c5 Nf3 e6 c3 Nf6
e4 c5 Nf3 e6 c3 Nf6 Bd3
e4 c5 Nf3 e6 c3 Nf6 d3
e4 c5 Nf3 e6 c3 Nf6 e5
e4 c5 Nf3 e6 c3 d5
e4 c5 Nf3 e6 c3 d5 e5
e4 c5 Nf3 e6 c3 d5 exd5
e4 c5 Nf3 e6 d3
e4 c5 Nf3 e6 d3 Nc6
e4 c5 Nf3 e6 d3 Nc6 Nbd2
e4 c5 Nf3 e6 d3 Nc6 c3
e4 c5 Nf3 e6 d3 Nc6 g3
e4 c5 Nf3 e6 d3 b6
e4 c5 Nf3 e6 d3 b6 Nbd2
e4 c5 Nf3 e6 d3 b6 g3
e4 c5 Nf3 e6 d3 d5
e4 c5 Nf3 e6 d3 d5 Nbd2
e4 c5 Nf3 e6 d3 d5 Qe2
e4 c5 Nf3 e6 d3 d6
e4 c5 Nf3 e6 d3 d6 c3
e4 c5 Nf3 e6 d3 d6 g3
e4 c5 Nf3 e6 d4
e4 c5 Nf3 e6 d4 cxd4
e4 c5 Nf3 e6 d4 cxd4 Nxd4
e4 c5 Nf3 g6
e4 c5 Nf3 g6 Bc4
e4 c5 Nf3 g6 Bc4 Bg7
e4 c5 Nf3 g6 Bc4 Bg7 Nc3
e4 c5 Nf3 g6 Bc4 Bg7 O-O
e4 c5 Nf3 g6 Bc4 Bg7 c3
e4 c5 Nf3 g6 Bc4 Nc6
e4 c5 Nf3 g6 Bc4 Nc6 Nc3
e4 c5 Nf3 g6 Bc4 Nc6 O-O
e4 c5 Nf3 g6 Bc4 Nc6 c3
e4 c5 Nf3 g6 Bc4 Nc6 d4
e4 c5 Nf3 g6 Bc4 Nf6
e4 c5 Nf3 g6 Nc3
e4 c5 Nf3 g6 Nc3 Bg7
e4 c5 Nf3 g6 Nc3 Bg7 Bc4
e4 c5 Nf3 g6 Nc3 Bg7 d3
e4 c5 Nf3 g6 Nc3 Bg7 d4
e4 c5 Nf3 g6 Nc3 Bg7 g3
e4 c5 Nf3 g6 Nc3 Bg7 h4
e4 c5 Nf3 g6 Nc3 Nc6
e4 c5 Nf3 g6 c3
e4 c5 Nf3 g6 c3 Bg7
e4 c5 Nf3 g6 c3 Bg7 Bc4
e4 c5 Nf3 g6 c3 Bg7 Be2
e4 c5 Nf3 g6 c3 Bg7 Na3
e4 c5 Nf3 g6 c3 Bg7 d4
e4 c5 Nf3 g6 c3 Bg7 h3
e4 c5 Nf3 g6 c3 Nf6
e4 c5 Nf3 g6 c3 Nf6 Bd3
e4 c5 Nf3 g6 c3 Nf6 d3
e4 c5 Nf3 g6 c3 Nf6 e5
e4 c5 Nf3 g6 c3 d5
e4 c5 Nf3 g6 c3 d5 Bb5+
e4 c5 Nf3 g6 c3 d5 e5
e4 c5 Nf3 g6 c3 d5 exd5
e4 c5 Nf3 g6 c4
e4 c5 Nf3 g6 c4 Bg7
e4 c5 Nf3 g6 c4 Bg7 d4
e4 c5 Nf3 g6 c4 Nc6
e4 c5 Nf3 g6 c4 Nc6 Nc3
e4 c5 Nf3 g6 c4 Nc6 d4
e4 c5 Nf3 g6 c4 d6
e4 c5 Nf3 g6 c4 d6 d4
e4 c5 Nf3 g6 d4
e4 c5 Nf3 g6 d4 Bg7
e4 c5 Nf3 g6 d4 Bg7 Nc3
e4 c5 Nf3 g6 d4 Bg7 c3
e4 c5 Nf3 g6 d4 Bg7 c4
e4 c5 Nf3 g6 d4 Bg7 d5
e4 c5 Nf3 g6 d4 Bg7 dxc5
e4 c5 Nf3 g6 d4 cxd4
e4 c5 Nf3 g6 d4 cxd4 Nxd4
e4 c5 Nf3 g6 d4 cxd4 Qxd4
e4 c5 c3
e4 c5 c3 Nf6
e4 c5 c3 Nf6 d3
e4 c5 c3 Nf6 d3 Nc6
e4 c5 c3 Nf6 d3 Nc6 Nd2
e4 c5 c3 Nf6 d3 Nc6 Nf3
e4 c5 c3 Nf6 d3 Nc6 f4
e4 c5 c3 Nf6 d3 Nc6 g3
e4 c5 c3 Nf6 d3 d5
e4 c5 c3 Nf6 d3 d5 Nd2
e4 c5 c3 Nf6 d3 d5 e5
e4 c5 c3 Nf6 d3 d6
e4 c5 c3 Nf6 d3 e5
e4 c5 c3 Nf6 d3 g6
e4 c5 c3 Nf6 e5
e4 c5 c3 Nf6 e5 Nd5
e4 c5 c3 Nf6 e5 Nd5 Bc4
e4 c5 c3 Nf6 e5 Nd5 Nf3
e4 c5 c3 Nf6 e5 Nd5 d4
e4 c5 c3 Nf6 e5 Nd5 g3
e4 c5 c3 d5
e4 c5 c3 d5 exd5
e4 c5 c3 d5 exd5 Nf6
e4 c5 c3 d5 exd5 Nf6 Bb5+
e4 c5 c3 d5 exd5 Nf6 Nf3
e4 c5 c3 d5 exd5 Nf6 Qa4+
e4 c5 c3 d5 exd5 Nf6 c4
e4 c5 c3 d5 exd5 Nf6 d4
e4 c5 c3 d5 exd5 Qxd5
e4 c5 c3 d5 exd5 Qxd5 Nf3
e4 c5 c3 d5 exd5 Qxd5 d4
e4 c5 c3 d6
e4 c5 c3 d6 Nf3
e4 c5 c3 d6 Nf3 Nf6
e4 c5 c3 d6 Nf3 Nf6 Bc4
e4 c5 c3 d6 Nf3 Nf6 Bd3
e4 c5 c3 d6 Nf3 Nf6 Be2
e4 c5 c3 d6 Nf3 Nf6 d3
e4 c5 c3 d6 Nf3 Nf6 h3
e4 c5 c3 d6 d4
e4 c5 c3 d6 d4 Nd7
e4 c5 c3 d6 d4 Nd7 Bd3
e4 c5 c3 d6 d4 Nd7 Be3
e4 c5 c3 d6 d4 Nd7 Nf3
e4 c5 c3 d6 d4 Nd7 f4
e4 c5 c3 d6 d4 Nf6
e4 c5 c3 d6 d4 Nf6 Bd3
e4 c5 c3 d6 d4 Nf6 dxc5
e4 c5 c3 d6 d4 Nf6 f3
e4 c5 c3 d6 d4 Qc7
e4 c5 c3 d6 d4 Qc7 Bd3
e4 c5 c3 d6 d4 Qc7 Be3
e4 c5 c3 d6 d4 Qc7 Nf3
e4 c5 c3 d6 d4 Qc7 g3
e4 c5 c3 d6 d4 Qc7 h3
e4 c5 c3 d6 d4 cxd4
e4 c5 c3 d6 d4 cxd4 cxd4
e4 c5 c3 e6
e4 c5 c3 e6 Nf3
e4 c5 c3 e6 Nf3 Nc6
e4 c5 c3 e6 Nf3 Nc6 Bb5
e4 c5 c3 e6 Nf3 Nc6 Be2
e4 c5 c3 e6 Nf3 Nc6 d3
e4 c5 c3 e6 Nf3 Nc6 d4
e4 c5 c3 e6 Nf3 Nf6
e4 c5 c3 e6 Nf3 Nf6 Bd3
e4 c5 c3 e6 Nf3 Nf6 d3
e4 c5 c3 e6 Nf3 Nf6 e5
e4 c5 c3 e6 Nf3 d5
e4 c5 c3 e6 Nf3 d5 e5
e4 c5 c3 e6 Nf3 d5 exd5
e4 c5 c3 e6 d4
e4 c5 c3 e6 d4 Nf6
e4 c5 c3 e6 d4 Nf6 Bd3
e4 c5 c3 e6 d4 Nf6 Nd2
e4 c5 c3 e6 d4 Nf6 e5
e4 c5 c3 e6 d4 b6
e4 c5 c3 e6 d4 b6 Bd3
e4 c5 c3 e6 d4 b6 Nf3
e4 c5 c3 e6 d4 cxd4
e4 c5 c3 e6 d4 cxd4 Nf3
e4 c5 c3 e6 d4 cxd4 cxd4
e4 c5 c3 e6 d4 d5
e4 c5 c3 e6 d4 d5 e5
e4 c5 c3 e6 d4 d5 exd5
e4 c5 c3 g6
e4 c5 c3 g6 Nf3
e4 c5 c3 g6 Nf3 Bg7
e4 c5 c3 g6 Nf3 Bg7 Bc4
e4 c5 c3 g6 Nf3 Bg7 Be2
e4 c5 c3 g6 Nf3 Bg7 Na3
e4 c5 c3 g6 Nf3 Bg7 d4
e4 c5 c3 g6 Nf3 Bg7 h3
e4 c5 c3 g6 Nf3 Nf6
e4 c5 c3 g6 Nf3 Nf6 Bd3
e4 c5 c3 g6 Nf3 Nf6 d3
e4 c5 c3 g6 Nf3 Nf6 e5
e4 c5 c3 g6 Nf3 d5
e4 c5 c3 g6 Nf3 d5 Bb5+
e4 c5 c3 g6 Nf3 d5 e5
e4 c5 c3 g6 Nf3 d5 exd5
e4 c5 c3 g6 d4
e4 c5 c3 g6 d4 Bg7
e4 c5 c3 g6 d4 Bg7 Nf3
e4 c5 c3 g6 d4 Bg7 dxc5
e4 c5 c3 g6 d4 Qa5
e4 c5 c3 g6 d4 Qc7
e4 c5 c3 g6 d4 cxd4
e4 c5 c3 g6 d4 cxd4 Nf3
e4 c5 c3 g6 d4 cxd4 cxd4
e4 c6
e4 c6 Nc3
e4 c6 Nc3 d5
e4 c6 Nc3 d5 Nf3
e4 c6 Nc3 d5 Nf3 Bg4
e4 c6 Nc3 d5 Nf3 Bg4 Be2
e4 c6 Nc3 d5 Nf3 Bg4 d4
e4 c6 Nc3 d5 Nf3 Bg4 h3
e4 c6 Nc3 d5 Nf3 Nf6
e4 c6 Nc3 d5 Nf3 Nf6 Qe2
e4 c6 Nc3 d5 Nf3 Nf6 d3
e4 c6 Nc3 d5 Nf3 Nf6 e5
e4 c6 Nc3 d5 Nf3 Nf6 exd5
e4 c6 Nc3 d5 Nf3 a6
e4 c6 Nc3 d5 Nf3 a6 a4
e4 c6 Nc3 d5 Nf3 a6 d3
e4 c6 Nc3 d5 Nf3 a6 d4
e4 c6 Nc3 d5 Nf3 a6 g3
e4 c6 Nc3 d5 Nf3 a6 h3
e4 c6 Nc3 d5 Nf3 dxe4
e4 c6 Nc3 d5 Nf3 dxe4 Nxe4
e4 c6 Nc3 d5 Nf3 g6
e4 c6 Nc3 d5 Nf3 g6 d4
e4 c6 Nc3 d5 Nf3 g6 exd5
e4 c6 Nc3 d5 Nf3 g6 h3
e4 c6 Nc3 d5 Qe2
e4 c6 Nc3 d5 Qe2 Nf6
e4 c6 Nc3 d5 Qe2 d4
e4 c6 Nc3 d5 Qe2 d4 Nb1
e4 c6 Nc3 d5 Qe2 d4 Nd1
e4 c6 Nc3 d5 Qe2 dxe4
e4 c6 Nc3 d5 Qe2 dxe4 Nxe4
e4 c6 Nc3 d5 Qe2 e6
e4 c6 Nc3 d5 Qe2 g6
e4 c6 Nc3 d5 Qf3
e4 c6 Nc3 d5 Qf3 Nf6
e4 c6 Nc3 d5 Qf3 Nf6 e5
e4 c6 Nc3 d5 Qf3 d4
e4 c6 Nc3 d5 Qf3 d4 Bc4
e4 c6 Nc3 d5 Qf3 d4 Nce2
e4 c6 Nc3 d5 Qf3 dxe4
e4 c6 Nc3 d5 Qf3 dxe4 Nxe4
e4 c6 Nc3 d5 Qf3 e5
e4 c6 Nc3 d5 Qf3 e6
e4 c6 Nc3 d5 Qf3 e6 Nh3
e4 c6 Nc3 d5 Qf3 e6 Qg3
e4 c6 Nc3 d5 Qf3 e6 d3
e4 c6 Nc3 d5 Qf3 e6 d4
e4 c6 Nc3 d5 d3
e4 c6 Nc3 d5 d3 Nf6
e4 c6 Nc3 d5 d3 d4
e4 c6 Nc3 d5 d3 dxe4
e4 c6 Nc3 d5 d3 dxe4 Nxe4
e4 c6 Nc3 d5 d3 dxe4 dxe4
e4 c6 Nc3 d5 d3 e5
e4 c6 Nc3 d5 d3 e5 Nf3
e4 c6 Nc3 d5 d3 e5 f4
e4 c6 Nc3 d5 d3 e5 g3
e4 c6 Nc3 d5 d3 g6
e4 c6 Nc3 d5 d4
e4 c6 Nc3 d5 d4 dxe4
e4 c6 Nc3 d5 d4 dxe4 Nxe4
e4 c6 Nc3 d5 d4 g6
e4 c6 Nc3 d5 d4 g6 Be3
e4 c6 Nc3 d5 d4 g6 Nf3
e4 c6 Nc3 d5 d4 g6 e5
e4 c6 Nc3 d5 d4 g6 f3
e4 c6 Nc3 d5 d4 g6 h3
e4 c6 Nc3 g6
e4 c6 Nc3 g6 Bc4
e4 c6 Nc3 g6 Bc4 Bg7
e4 c6 Nc3 g6 Bc4 Nf6
e4 c6 Nc3 g6 Bc4 b5
e4 c6 Nc3 g6 Bc4 d6
e4 c6 Nc3 g6 Nf3
e4 c6 Nc3 g6 d4
e4 c6 Nc3 g6 d4 Bg7
e4 c6 Nc3 g6 d4 Bg7 Bc4
e4 c6 Nc3 g6 d4 Bg7 Be3
e4 c6 Nc3 g6 d4 Bg7 Nf3
e4 c6 Nc3 g6 d4 Bg7 f4
e4 c6 Nc3 g6 d4 Bg7 h3
e4 c6 Nc3 g6 d4 d5
e4 c6 Nc3 g6 d4 d5 Be3
e4 c6 Nc3 g6 d4 d5 Nf3
e4 c6 Nc3 g6 d4 d5 e5
e4 c6 Nc3 g6 d4 d5 f3
e4 c6 Nc3 g6 d4 d5 h3
e4 c6 Nc3 g6 d4 d6
e4 c6 Nc3 g6 d4 d6 Bc4
e4 c6 Nc3 g6 d4 d6 Be3
e4 c6 Nc3 g6 d4 d6 Nf3
e4 c6 Nc3 g6 d4 d6 a4
e4 c6 Nc3 g6 d4 d6 f4
e4 c6 Nc3 g6 g3
e4 c6 Nc3 g6 h4
e4 c6 Nf3
e4 c6 Nf3 d5
e4 c6 Nf3 d5 Nc3
e4 c6 Nf3 d5 Nc3 Bg4
e4 c6 Nf3 d5 Nc3 Bg4 Be2
e4 c6 Nf3 d5 Nc3 Bg4 d4
e4 c6 Nf3 d5 Nc3 Bg4 h3
e4 c6 Nf3 d5 Nc3 Nf6
e4 c6 Nf3 d5 Nc3 Nf6 Qe2
e4 c6 Nf3 d5 Nc3 Nf6 d3
e4 c6 Nf3 d5 Nc3 Nf6 e5
e4 c6 Nf3 d5 Nc3 Nf6 exd5
e4 c6 Nf3 d5 Nc3 a6
e4 c6 Nf3 d5 Nc3 a6 a4
e4 c6 Nf3 d5 Nc3 a6 d3
e4 c6 Nf3 d5 Nc3 a6 d4
e4 c6 Nf3 d5 Nc3 a6 g3
e4 c6 Nf3 d5 Nc3 a6 h3
e4 c6 Nf3 d5 Nc3 dxe4
e4 c6 Nf3 d5 Nc3 dxe4 Nxe4
e4 c6 Nf3 d5 Nc3 g6
e4 c6 Nf3 d5 Nc3 g6 d4
e4 c6 Nf3 d5 Nc3 g6 exd5
e4 c6 Nf3 d5 Nc3 g6 h3
e4 c6 Nf3 d5 d3
e4 c6 Nf3 d5 d3 Bg4
e4 c6 Nf3 d5 d3 Bg4 Be2
e4 c6 Nf3 d5 d3 Bg4 Nbd2
e4 c6 Nf3 d5 d3 Bg4 Qe2
e4 c6 Nf3 d5 d3 Bg4 h3
e4 c6 Nf3 d5 d3 Qc7
e4 c6 Nf3 d5 d3 Qc7 Nbd2
e4 c6 Nf3 d5 d3 Qc7 Nc3
e4 c6 Nf3 d5 d3 Qc7 e5
e4 c6 Nf3 d5 d3 Qc7 exd5
e4 c6 Nf3 d5 d3 Qc7 g3
e4 c6 Nf3 d5 d3 dxe4
e4 c6 Nf3 d5 d3 dxe4 dxe4
e4 c6 Nf3 d5 d3 e6
e4 c6 Nf3 d5 d3 e6 Be2
e4 c6 Nf3 d5 d3 e6 Nbd2
e4 c6 Nf3 d5 d3 e6 Qe2
e4 c6 Nf3 d5 d3 g6
e4 c6 Nf3 d5 d3 g6 Be2
e4 c6 Nf3 d5 d3 g6 Nbd2
e4 c6 Nf3 d5 d3 g6 Qe2
e4 c6 Nf3 d5 d3 g6 e5
e4 c6 Nf3 d5 d3 g6 exd5
e4 c6 Nf3 d5 e5
e4 c6 Nf3 d5 e5 Bf5
e4 c6 Nf3 d5 e5 Bf5 Be2
e4 c6 Nf3 d5 e5 Bf5 Nh4
e4 c6 Nf3 d5 e5 Bf5 d4
e4 c6 Nf3 d5 e5 Bg4
e4 c6 Nf3 d5 e5 Bg4 Be2
e4 c6 Nf3 d5 e5 Bg4 d4
e4 c6 Nf3 d5 e5 Bg4 h3
e4 c6 Nf3 d5 e5 c5
e4 c6 Nf3 d5 e5 c5 Be2
e4 c6 Nf3 d5 e5 c5 c4
e4 c6 Nf3 d5 e5 c5 d4
e4 c6 Nf3 d5 e5 c5 h3
e4 c6 Nf3 d5 exd5
e4 c6 Nf3 d5 exd5 cxd5
e4 c6 Nf3 d5 exd5 cxd5 Ne5
e4 c6 Nf3 d5 exd5 cxd5 c4
e4 c6 Nf3 d5 exd5 cxd5 d4
e4 c6 Nf3 g6
e4 c6 Nf3 g6 Nc3
e4 c6 Nf3 g6 c4
e4 c6 Nf3 g6 d3
e4 c6 Nf3 g6 d4
e4 c6 Nf3 g6 d4 Bg7
e4 c6 Nf3 g6 d4 Bg7 Bd3
e4 c6 Nf3 g6 d4 Bg7 Nc3
e4 c6 Nf3 g6 d4 Bg7 c3
e4 c6 Nf3 g6 d4 Bg7 c4
e4 c6 Nf3 g6 d4 Bg7 h3
e4 c6 Nf3 g6 d4 d5
e4 c6 Nf3 g6 d4 d5 Nbd2
e4 c6 Nf3 g6 d4 d5 Nc3
e4 c6 Nf3 g6 d4 d5 e5
e4 c6 Nf3 g6 d4 d5 exd5
e4 c6 Nf3 g6 d4 d6
e4 c6 c4
e4 c6 c4 d5
e4 c6 c4 d5 cxd5
e4 c6 c4 d5 cxd5 cxd5
e4 c6 c4 d5 cxd5 cxd5 e5
e4 c6 c4 d5 cxd5 cxd5 exd5
e4 c6 c4 d5 exd5
e4 c6 c4 d5 exd5 Nf6
e4 c6 c4 d5 exd5 Nf6 Nc3
e4 c6 c4 d5 exd5 Nf6 Nf3
e4 c6 c4 d5 exd5 Nf6 Qa4
e4 c6 c4 d5 exd5 Nf6 d4
e4 c6 c4 d5 exd5 Nf6 dxc6
e4 c6 c4 d5 exd5 cxd5
e4 c6 c4 d5 exd5 cxd5 cxd5
e4 c6 c4 d5 exd5 cxd5 d4
e4 c6 c4 d6
e4 c6 c4 d6 Nc3
e4 c6 c4 d6 Nf3
e4 c6 c4 d6 d4
e4 c6 c4 d6 d4 Nd7
e4 c6 c4 d6 d4 Nd7 Nc3
e4 c6 c4 d6 d4 Nd7 Nf3
e4 c6 c4 d6 d4 Nf6
e4 c6 c4 d6 d4 Nf6 Nc3
e4 c6 c4 d6 d4 Qc7
e4 c6 c4 d6 d4 e5
e4 c6 c4 d6 d4 e5 Nc3
e4 c6 c4 d6 d4 e5 Ne2
e4 c6 c4 d6 d4 e5 Nf3
e4 c6 c4 d6 d4 e5 d5
e4 c6 c4 d6 d4 e5 f4
e4 c6 c4 d6 d4 g6
e4 c6 c4 d6 d4 g6 Nc3
e4 c6 c4 d6 d4 g6 Nf3
e4 c6 c4 e5
e4 c6 c4 e5 Nc3
e4 c6 c4 e5 Nc3 Bb4
e4 c6 c4 e5 Nc3 Bc5
e4 c6 c4 e5 Nc3 Be7
e4 c6 c4 e5 Nc3 Nf6
e4 c6 c4 e5 Nc3 Nf6 Nf3
e4 c6 c4 e5 Nc3 Nf6 d4
e4 c6 c4 e5 Nc3 Nf6 f4
e4 c6 c4 e5 Nc3 Nf6 g3
e4 c6 c4 e5 Nc3 d6
e4 c6 c4 e5 Nf3
e4 c6 c4 e5 Nf3 Nf6
e4 c6 c4 e5 Nf3 Nf6 Nc3
e4 c6 c4 e5 Nf3 Nf6 Nxe5
e4 c6 c4 e5 Nf3 Qa5
e4 c6 c4 e5 Nf3 Qa5 Be2
e4 c6 c4 e5 Nf3 Qa5 Nc3
e4 c6 c4 e5 Nf3 Qa5 g3
e4 c6 c4 e5 Nf3 Qc7
e4 c6 c4 e5 Nf3 d6
e4 c6 c4 e5 Nf3 d6 Nc3
e4 c6 c4 e5 Nf3 d6 d4
e4 c6 c4 e5 Nf3 d6 h3
e4 c6 c4 e5 Nf3 f5
e4 c6 c4 e5 d4
e4 c6 c4 e5 d4 Bb4+
e4 c6 c4 e5 d4 Nf6
e4 c6 c4 e5 d4 d6
e4 c6 c4 e5 d4 d6 Nc3
e4 c6 c4 e5 d4 d6 Ne2
e4 c6 c4 e5 d4 d6 Nf3
e4 c6 c4 e5 d4 d6 d5
e4 c6 c4 e5 d4 d6 f4
e4 c6 c4 g6
e4 c6 c4 g6 Nc3
e4 c6 c4 g6 Nc3 Bg7
e4 c6 c4 g6 Nc3 Bg7 Nf3
e4 c6 c4 g6 Nc3 Bg7 d4
e4 c6 c4 g6 Nc3 Bg7 g3
e4 c6 c4 g6 d4
e4 c6 c4 g6 d4 Bg7
e4 c6 c4 g6 d4 Bg7 Nc3
e4 c6 c4 g6 d4 Bg7 Nf3
e4 c6 c4 g6 d4 d5
e4 c6 c4 g6 d4 d5 Nc3
e4 c6 c4 g6 d4 d5 cxd5
e4 c6 c4 g6 d4 d5 e5
e4 c6 c4 g6 d4 d5 exd5
e4 c6 c4 g6 d4 d6
e4 c6 c4 g6 d4 d6 Nc3
e4 c6 c4 g6 d4 d6 Nf3
e4 c6 d3
e4 c6 d3 d5
e4 c6 d3 d5 Nd2
e4 c6 d3 d5 Nd2 Nf6
e4 c6 d3 d5 Nd2 Nf6 Ngf3
e4 c6 d3 d5 Nd2 Nf6 e5
e4 c6 d3 d5 Nd2 Nf6 g3
e4 c6 d3 d5 Nd2 Qc7
e4 c6 d3 d5 Nd2 Qc7 Ngf3
e4 c6 d3 d5 Nd2 Qc7 Qe2
e4 c6 d3 d5 Nd2 Qc7 g3
e4 c6 d3 d5 Nd2 dxe4
e4 c6 d3 d5 Nd2 dxe4 dxe4
e4 c6 d3 d5 Nd2 e5
e4 c6 d3 d5 Nd2 e5 Ngf3
e4 c6 d3 d5 Nd2 e5 g3
e4 c6 d3 d5 Nd2 g6
e4 c6 d3 d5 Nd2 g6 Ngf3
e4 c6 d3 d5 Nd2 g6 f4
e4 c6 d3 d5 Nd2 g6 g3
e4 c6 d3 d5 Nf3
e4 c6 d3 d5 Nf3 Bg4
e4 c6 d3 d5 Nf3 Bg4 Be2
e4 c6 d3 d5 Nf3 Bg4 Nbd2
e4 c6 d3 d5 Nf3 Bg4 Qe2
e4 c6 d3 d5 Nf3 Bg4 h3
e4 c6 d3 d5 Nf3 Qc7
e4 c6 d3 d5 Nf3 Qc7 Nbd2
e4 c6 d3 d5 Nf3 Qc7 Nc3
e4 c6 d3 d5 Nf3 Qc7 e5
e4 c6 d3 d5 Nf3 Qc7 exd5
e4 c6 d3 d5 Nf3 Qc7 g3
e4 c6 d3 d5 Nf3 dxe4
e4 c6 d3 d5 Nf3 dxe4 dxe4
e4 c6 d3 d5 Nf3 e6
e4 c6 d3 d5 Nf3 e6 Be2
e4 c6 d3 d5 Nf3 e6 Nbd2
e4 c6 d3 d5 Nf3 e6 Qe2
e4 c6 d3 d5 Nf3 g6
e4 c6 d3 d5 Nf3 g6 Be2
e4 c6 d3 d5 Nf3 g6 Nbd2
e4 c6 d3 d5 Nf3 g6 Qe2
e4 c6 d3 d5 Nf3 g6 e5
e4 c6 d3 d5 Nf3 g6 exd5
e4 c6 d3 d5 Qe2
e4 c6 d3 d5 Qe2 Qc7
e4 c6 d3 d5 Qe2 dxe4
e4 c6 d3 d5 Qe2 dxe4 dxe4
e4 c6 d3 d5 Qe2 g6
e4 c6 d3 e5
e4 c6 d3 e5 Nd2
e4 c6 d3 e5 Nf3
e4 c6 d3 e5 Nf3 Nf6
e4 c6 d3 e5 Nf3 Nf6 Be2
e4 c6 d3 e5 Nf3 Nf6 Nbd2
e4 c6 d3 e5 Nf3 Nf6 c3
e4 c6 d3 e5 Nf3 Nf6 g3
e4 c6 d3 e5 Nf3 d6
e4 c6 d3 e5 Nf3 d6 d4
e4 c6 d3 e5 Nf3 d6 g3
e4 c6 d3 e5 f4
e4 c6 d3 e5 g3
e4 c6 d3 g6
e4 c6 d3 g6 Nd2
e4 c6 d3 g6 Nf3
e4 c6 d3 g6 Nf3 Bg7
e4 c6 d3 g6 Nf3 Bg7 Be2
e4 c6 d3 g6 Nf3 Bg7 Nbd2
e4 c6 d3 g6 Nf3 Bg7 c3
e4 c6 d3 g6 Nf3 Bg7 g3
e4 c6 d3 g6 f4
e4 c6 d3 g6 g3
e4 c6 d3 g6 g3 Bg7
e4 c6 d3 g6 g3 Bg7 Bg2
e4 c6 d4
e4 c6 d4 d5
e4 c6 d4 d5 Nc3
e4 c6 d4 d5 Nc3 dxe4
e4 c6 d4 d5 Nc3 dxe4 Nxe4
e4 c6 d4 d5 Nc3 g6
e4 c6 d4 d5 Nc3 g6 Be3
e4 c6 d4 d5 Nc3 g6 Nf3
e4 c6 d4 d5 Nc3 g6 e5
e4 c6 d4 d5 Nc3 g6 f3
e4 c6 d4 d5 Nc3 g6 h3
e4 c6 d4 d5 Nd2
e4 c6 d4 d5 Nd2 dxe4
e4 c6 d4 d5 Nd2 dxe4 Nxe4
e4 c6 d4 d5 Nd2 g6
e4 c6 d4 d5 Nd2 g6 Bd3
e4 c6 d4 d5 Nd2 g6 Ngf3
e4 c6 d4 d5 Nd2 g6 c3
e4 c6 d4 d5 Nd2 g6 e5
e4 c6 d4 d5 Nd2 g6 h3
e4 c6 d4 d5 e5
e4 c6 d4 d5 e5 Bf5
e4 c6 d4 d5 e5 Bf5 Be3
e4 c6 d4 d5 e5 Bf5 Nc3
e4 c6 d4 d5 e5 Bf5 Nd2
e4 c6 d4 d5 e5 Bf5 Nf3
e4 c6 d4 d5 e5 Bf5 h4
e4 c6 d4 d5 e5 c5
e4 c6 d4 d5 e5 c5 Nf3
e4 c6 d4 d5 e5 c5 c3
e4 c6 d4 d5 e5 c5 c4
e4 c6 d4 d5 e5 c5 dxc5
e4 c6 d4 d5 exd5
e4 c6 d4 d5 exd5 cxd5
e4 c6 d4 d5 exd5 cxd5 Bd3
e4 c6 d4 d5 exd5 cxd5 Bf4
e4 c6 d4 d5 exd5 cxd5 Nf3
e4 c6 d4 d5 exd5 cxd5 c3
e4 c6 d4 d5 exd5 cxd5 c4
e4 c6 d4 d5 f3
e4 c6 d4 d5 f3 Qb6
e4 c6 d4 d5 f3 Qb6 Nc3
e4 c6 d4 d5 f3 Qb6 a3
e4 c6 d4 d5 f3 Qb6 a4
e4 c6 d4 d5 f3 Qb6 c3
e4 c6 d4 d5 f3 dxe4
e4 c6 d4 d5 f3 dxe4 Nc3
e4 c6 d4 d5 f3 dxe4 fxe4
e4 c6 d4 d5 f3 e5
e4 c6 d4 d5 f3 e5 dxe5
e4 c6 d4 d5 f3 e6
e4 c6 d4 d5 f3 e6 Bd3
e4 c6 d4 d5 f3 e6 Be3
e4 c6 d4 d5 f3 e6 Nc3
e4 c6 d4 d5 f3 g6
e4 c6 d4 d5 f3 g6 Be3
e4 c6 d4 d5 f3 g6 Nc3
e4 c6 d4 d5 f3 g6 c3
e4 c6 d4 d5 f3 g6 e5
e4 c6 d4 g6
e4 c6 d4 g6 Nc3
e4 c6 d4 g6 Nc3 Bg7
e4 c6 d4 g6 Nc3 Bg7 Bc4
e4 c6 d4 g6 Nc3 Bg7 Be3
e4 c6 d4 g6 Nc3 Bg7 Nf3
e4 c6 d4 g6 Nc3 Bg7 f4
e4 c6 d4 g6 Nc3 Bg7 h3
e4 c6 d4 g6 Nc3 d5
e4 c6 d4 g6 Nc3 d5 Be3
e4 c6 d4 g6 Nc3 d5 Nf3
e4 c6 d4 g6 Nc3 d5 e5
e4 c6 d4 g6 Nc3 d5 f3
e4 c6 d4 g6 Nc3 d5 h3
e4 c6 d4 g6 Nc3 d6
e4 c6 d4 g6 Nc3 d6 Bc4
e4 c6 d4 g6 Nc3 d6 Be3
e4 c6 d4 g6 Nc3 d6 Nf3
e4 c6 d4 g6 Nc3 d6 a4
e4 c6 d4 g6 Nc3 d6 f4
e4 c6 d4 g6 Nf3
e4 c6 d4 g6 Nf3 Bg7
e4 c6 d4 g6 Nf3 Bg7 Bd3
e4 c6 d4 g6 Nf3 Bg7 Nc3
e4 c6 d4 g6 Nf3 Bg7 c3
e4 c6 d4 g6 Nf3 Bg7 c4
e4 c6 d4 g6 Nf3 Bg7 h3
e4 c6 d4 g6 Nf3 d5
e4 c6 d4 g6 Nf3 d5 Nbd2
e4 c6 d4 g6 Nf3 d5 Nc3
e4 c6 d4 g6 Nf3 d5 e5
e4 c6 d4 g6 Nf3 d5 exd5
e4 c6 d4 g6 Nf3 d6
e4 c6 d4 g6 c3
e4 c6 d4 g6 c3 Bg7
e4 c6 d4 g6 c3 Bg7 Bd3
e4 c6 d4 g6 c3 Bg7 Nd2
e4 c6 d4 g6 c3 Bg7 Nf3
e4 c6 d4 g6 c3 Bg7 f4
e4 c6 d4 g6 c3 Bg7 h4
e4 c6 d4 g6 c3 d5
e4 c6 d4 g6 c3 d5 Nd2
e4 c6 d4 g6 c3 d5 e5
e4 c6 d4 g6 c3 d5 exd5
e4 c6 d4 g6 c3 d6
e4 c6 d4 g6 c4
e4 c6 d4 g6 c4 Bg7
e4 c6 d4 g6 c4 Bg7 Nc3
e4 c6 d4 g6 c4 Bg7 Nf3
e4 c6 d4 g6 c4 d5
e4 c6 d4 g6 c4 d5 Nc3
e4 c6 d4 g6 c4 d5 cxd5
e4 c6 d4 g6 c4 d5 e5
e4 c6 d4 g6 c4 d5 exd5
e4 c6 d4 g6 c4 d6
e4 c6 d4 g6 c4 d6 Nc3
e4 c6 d4 g6 c4 d6 Nf3
e4 c6 d4 g6 f4
e4 c6 d4 g6 f4 Bg7
e4 c6 d4 g6 f4 d5
e4 c6 d4 g6 f4 d5 e5
e4 d6
e4 d6 Nc3
e4 d6 Nc3 Nf6
e4 d6 Nc3 Nf6 Bc4
e4 d6 Nc3 Nf6 Nf3
e4 d6 Nc3 Nf6 d4
e4 d6 Nc3 Nf6 d4 Nbd7
e4 d6 Nc3 Nf6 d4 Nbd7 Be3
e4 d6 Nc3 Nf6 d4 Nbd7 Nf3
e4 d6 Nc3 Nf6 d4 Nbd7 f4
e4 d6 Nc3 Nf6 d4 Nbd7 g3
e4 d6 Nc3 Nf6 d4 Nbd7 g4
e4 d6 Nc3 Nf6 d4 c6
e4 d6 Nc3 Nf6 d4 c6 Nf3
e4 d6 Nc3 Nf6 d4 c6 a4
e4 d6 Nc3 Nf6 d4 c6 f3
e4 d6 Nc3 Nf6 d4 c6 f4
e4 d6 Nc3 Nf6 d4 c6 g3
e4 d6 Nc3 Nf6 d4 e5
e4 d6 Nc3 Nf6 d4 e5 Nf3
e4 d6 Nc3 Nf6 d4 e5 Nge2
e4 d6 Nc3 Nf6 d4 e5 dxe5
e4 d6 Nc3 Nf6 d4 g6
e4 d6 Nc3 Nf6 d4 g6 Be3
e4 d6 Nc3 Nf6 d4 g6 Bg5
e4 d6 Nc3 Nf6 d4 g6 Nf3
e4 d6 Nc3 Nf6 d4 g6 f4
e4 d6 Nc3 Nf6 d4 g6 g3
e4 d6 Nc3 Nf6 f4
e4 d6 Nc3 Nf6 f4 c5
e4 d6 Nc3 Nf6 f4 c5 Bb5+
e4 d6 Nc3 Nf6 f4 c5 Nf3
e4 d6 Nc3 Nf6 f4 c6
e4 d6 Nc3 Nf6 f4 c6 Nf3
e4 d6 Nc3 Nf6 f4 c6 d4
e4 d6 Nc3 Nf6 f4 d5
e4 d6 Nc3 Nf6 f4 d5 e5
e4 d6 Nc3 Nf6 f4 e5
e4 d6 Nc3 Nf6 f4 e5 Bc4
e4 d6 Nc3 Nf6 f4 e5 Nf3
e4 d6 Nc3 Nf6 f4 g6
e4 d6 Nc3 Nf6 f4 g6 Bc4
e4 d6 Nc3 Nf6 f4 g6 Nf3
e4 d6 Nc3 Nf6 f4 g6 d4
e4 d6 Nc3 Nf6 g3
e4 d6 Nc3 Nf6 g3 Bg4
e4 d6 Nc3 Nf6 g3 c5
e4 d6 Nc3 Nf6 g3 c6
e4 d6 Nc3 Nf6 g3 e5
e4 d6 Nc3 Nf6 g3 e5 Bg2
e4 d6 Nc3 Nf6 g3 g6
e4 d6 Nc3 Nf6 g3 g6 Bg2
e4 d6 Nc3 c5
e4 d6 Nc3 c5 Nf3
e4 d6 Nc3 c5 Nf3 Nc6
e4 d6 Nc3 c5 Nf3 Nc6 Bb5
e4 d6 Nc3 c5 Nf3 Nc6 Bc4
e4 d6 Nc3 c5 Nf3 Nc6 d4
e4 d6 Nc3 c5 Nf3 Nc6 g3
e4 d6 Nc3 c5 Nf3 Nf6
e4 d6 Nc3 c5 Nf3 Nf6 Bb5+
e4 d6 Nc3 c5 Nf3 Nf6 Bc4
e4 d6 Nc3 c5 Nf3 Nf6 d4
e4 d6 Nc3 c5 Nf3 Nf6 e5
e4 d6 Nc3 c5 Nf3 Nf6 g3
e4 d6 Nc3 c5 Nf3 a6
e4 d6 Nc3 c5 Nf3 a6 Be2
e4 d6 Nc3 c5 Nf3 a6 a4
e4 d6 Nc3 c5 Nf3 a6 d4
e4 d6 Nc3 c5 Nf3 a6 e5
e4 d6 Nc3 c5 Nf3 a6 g3
e4 d6 Nc3 c5 Nf3 e5
e4 d6 Nc3 c5 Nf3 e5 Bb5+
e4 d6 Nc3 c5 Nf3 e5 Bc4
e4 d6 Nc3 c5 Nf3 e5 Nd5
e4 d6 Nc3 c5 Nf3 e5 a4
e4 d6 Nc3 c5 Nf3 e5 g3
e4 d6 Nc3 c5 Nf3 e6
e4 d6 Nc3 c5 Nf3 e6 Bb5+
e4 d6 Nc3 c5 Nf3 e6 d4
e4 d6 Nc3 c5 Nf3 e6 g3
e4 d6 Nc3 c5 Nge2
e4 d6 Nc3 c5 Nge2 Nc6
e4 d6 Nc3 c5 Nge2 Nc6 d3
e4 d6 Nc3 c5 Nge2 Nc6 d4
e4 d6 Nc3 c5 Nge2 Nc6 g3
e4 d6 Nc3 c5 Nge2 Nf6
e4 d6 Nc3 c5 Nge2 Nf6 d4
e4 d6 Nc3 c5 Nge2 Nf6 g3
e4 d6 Nc3 c5 Nge2 Nf6 h3
e4 d6 Nc3 c5 Nge2 a6
e4 d6 Nc3 c5 Nge2 a6 a4
e4 d6 Nc3 c5 Nge2 a6 d4
e4 d6 Nc3 c5 Nge2 a6 f4
e4 d6 Nc3 c5 Nge2 a6 g3
e4 d6 Nc3 c5 Nge2 e5
e4 d6 Nc3 c5 Nge2 e5 Nd5
e4 d6 Nc3 c5 Nge2 e5 Ng3
e4 d6 Nc3 c5 Nge2 e5 g3
e4 d6 Nc3 c5 Nge2 g6
e4 d6 Nc3 c5 Nge2 g6 d4
e4 d6 Nc3 c5 Nge2 g6 g3
e4 d6 Nc3 c5 d4
e4 d6 Nc3 c5 d4 cxd4
e4 d6 Nc3 c5 d4 cxd4 Qxd4
e4 d6 Nc3 c5 f4
e4 d6 Nc3 c5 f4 Nc6
e4 d6 Nc3 c5 f4 Nc6 Bb5
e4 d6 Nc3 c5 f4 Nc6 Bc4
e4 d6 Nc3 c5 f4 Nc6 Nf3
e4 d6 Nc3 c5 f4 Nf6
e4 d6 Nc3 c5 f4 Nf6 Bb5+
e4 d6 Nc3 c5 f4 Nf6 Nf3
e4 d6 Nc3 c5 f4 a6
e4 d6 Nc3 c5 f4 a6 Nf3
e4 d6 Nc3 c5 f4 a6 a4
e4 d6 Nc3 c5 f4 a6 d4
e4 d6 Nc3 c5 f4 a6 g3
e4 d6 Nc3 c5 f4 e6
e4 d6 Nc3 c5 f4 e6 Nf3
e4 d6 Nc3 c5 f4 g6
e4 d6 Nc3 c5 f4 g6 Nf3
e4 d6 Nc3 c5 f4 g6 d4
e4 d6 Nc3 c5 g3
e4 d6 Nc3 c5 g3 Nc6
e4 d6 Nc3 c5 g3 Nc6 Bg2
e4 d6 Nc3 c5 g3 Nc6 d3
e4 d6 Nc3 c5 g3 Nf6
e4 d6 Nc3 c5 g3 Nf6 Bg2
e4 d6 Nc3 c5 g3 g6
e4 d6 Nc3 c5 g3 g6 Bg2
e4 d6 Nc3 c5 g3 g6 Nge2
e4 d6 Nc3 c5 g3 g6 d3
e4 d6 Nc3 c6
e4 d6 Nc3 e5
e4 d6 Nc3 e5 Bc4
e4 d6 Nc3 e5 Bc4 Be6
e4 d6 Nc3 e5 Bc4 Be7
e4 d6 Nc3 e5 Bc4 Nc6
e4 d6 Nc3 e5 Bc4 Nf6
e4 d6 Nc3 e5 Bc4 Nf6 Nf3
e4 d6 Nc3 e5 Bc4 Nf6 d3
e4 d6 Nc3 e5 Bc4 Nf6 f4
e4 d6 Nc3 e5 Bc4 c6
e4 d6 Nc3 e5 Nf3
e4 d6 Nc3 e5 Nf3 Be7
e4 d6 Nc3 e5 Nf3 Nc6
e4 d6 Nc3 e5 Nf3 Nf6
e4 d6 Nc3 e5 Nf3 Nf6 Bc4
e4 d6 Nc3 e5 Nf3 Nf6 d4
e4 d6 Nc3 e5 Nf3 Nf6 g3
e4 d6 Nc3 e5 Nf3 c5
e4 d6 Nc3 e5 Nf3 c6
e4 d6 Nc3 e5 d4
e4 d6 Nc3 e5 f4
e4 d6 Nc3 e5 f4 Nc6
e4 d6 Nc3 e5 f4 Nf6
e4 d6 Nc3 e5 f4 exf4
e4 d6 Nc3 e5 f4 exf4 Bc4
e4 d6 Nc3 e5 f4 exf4 Nf3
e4 d6 Nc3 e5 f4 exf4 d4
e4 d6 Nc3 e5 g3
e4 d6 Nc3 e5 g3 Nc6
e4 d6 Nc3 e5 g3 Nf6
e4 d6 Nc3 e5 g3 c6
e4 d6 Nc3 e5 g3 f5
e4 d6 Nc3 e5 g3 g6
e4 d6 Nc3 g6
e4 d6 Nc3 g6 Bc4
e4 d6 Nc3 g6 Bc4 Bg7
e4 d6 Nc3 g6 Bc4 Nf6
e4 d6 Nc3 g6 d4
e4 d6 Nc3 g6 d4 Bg7
e4 d6 Nc3 g6 d4 Bg7 Be3
e4 d6 Nc3 g6 d4 Bg7 Bg5
e4 d6 Nc3 g6 d4 Bg7 Nf3
e4 d6 Nc3 g6 d4 Bg7 f4
e4 d6 Nc3 g6 d4 Bg7 g3
e4 d6 Nc3 g6 d4 Nf6
e4 d6 Nc3 g6 d4 Nf6 Be3
e4 d6 Nc3 g6 d4 Nf6 Bg5
e4 d6 Nc3 g6 d4 Nf6 Nf3
e4 d6 Nc3 g6 d4 Nf6 f4
e4 d6 Nc3 g6 d4 Nf6 g3
e4 d6 Nc3 g6 d4 a6
e4 d6 Nc3 g6 d4 a6 Be3
e4 d6 Nc3 g6 d4 a6 Nf3
e4 d6 Nc3 g6 d4 a6 a4
e4 d6 Nc3 g6 d4 a6 f4
e4 d6 Nc3 g6 d4 a6 g3
e4 d6 Nc3 g6 d4 c6
e4 d6 Nc3 g6 d4 c6 Bc4
e4 d6 Nc3 g6 d4 c6 Be3
e4 d6 Nc3 g6 d4 c6 Nf3
e4 d6 Nc3 g6 d4 c6 a4
e4 d6 Nc3 g6 d4 c6 f4
e4 d6 Nc3 g6 f4
e4 d6 Nc3 g6 f4 Bg7
e4 d6 Nc3 g6 f4 Bg7 Bc4
e4 d6 Nc3 g6 f4 Bg7 Nf3
e4 d6 Nc3 g6 f4 Bg7 d4
e4 d6 Nc3 g6 f4 c5
e4 d6 Nc3 g6 f4 c6
e4 d6 Nc3 g6 g3
e4 d6 Nc3 g6 g3 Bg7
e4 d6 Nc3 g6 g3 Bg7 Bg2
e4 d6 Nc3 g6 h4
e4 d6 d4
e4 d6 d4 Nf6
e4 d6 d4 Nf6 Bd3
e4 d6 d4 Nf6 Bd3 Nc6
e4 d6 d4 Nf6 Bd3 Nc6 Nf3
e4 d6 d4 Nf6 Bd3 Nc6 c3
e4 d6 d4 Nf6 Bd3 c5
e4 d6 d4 Nf6 Bd3 c5 c3
e4 d6 d4 Nf6 Bd3 c5 dxc5
e4 d6 d4 Nf6 Bd3 e5
e4 d6 d4 Nf6 Bd3 e5 Ne2
e4 d6 d4 Nf6 Bd3 e5 Nf3
e4 d6 d4 Nf6 Bd3 e5 c3
e4 d6 d4 Nf6 Bd3 e5 d5
e4 d6 d4 Nf6 Bd3 e5 dxe5
e4 d6 d4 Nf6 Bd3 g6
e4 d6 d4 Nf6 Bd3 g6 Ne2
e4 d6 d4 Nf6 Bd3 g6 Nf3
e4 d6 d4 Nf6 Bd3 g6 c3
e4 d6 d4 Nf6 Bd3 g6 c4
e4 d6 d4 Nf6 Bd3 g6 f4
e4 d6 d4 Nf6 Nc3
e4 d6 d4 Nf6 Nc3 Nbd7
e4 d6 d4 Nf6 Nc3 Nbd7 Be3
e4 d6 d4 Nf6 Nc3 Nbd7 Nf3
e4 d6 d4 Nf6 Nc3 Nbd7 f4
e4 d6 d4 Nf6 Nc3 Nbd7 g3
e4 d6 d4 Nf6 Nc3 Nbd7 g4
e4 d6 d4 Nf6 Nc3 c6
e4 d6 d4 Nf6 Nc3 c6 Nf3
e4 d6 d4 Nf6 Nc3 c6 a4
e4 d6 d4 Nf6 Nc3 c6 f3
e4 d6 d4 Nf6 Nc3 c6 f4
e4 d6 d4 Nf6 Nc3 c6 g3
e4 d6 d4 Nf6 Nc3 e5
e4 d6 d4 Nf6 Nc3 e5 Nf3
e4 d6 d4 Nf6 Nc3 e5 Nge2
e4 d6 d4 Nf6 Nc3 e5 dxe5
e4 d6 d4 Nf6 Nc3 g6
e4 d6 d4 Nf6 Nc3 g6 Be3
e4 d6 d4 Nf6 Nc3 g6 Bg5
e4 d6 d4 Nf6 Nc3 g6 Nf3
e4 d6 d4 Nf6 Nc3 g6 f4
e4 d6 d4 Nf6 Nc3 g6 g3
e4 d6 d4 Nf6 f3
e4 d6 d4 Nf6 f3 Nbd7
e4 d6 d4 Nf6 f3 Nbd7 Be3
e4 d6 d4 Nf6 f3 Nbd7 Nc3
e4 d6 d4 Nf6 f3 Nbd7 Ne2
e4 d6 d4 Nf6 f3 Nbd7 Nh3
e4 d6 d4 Nf6 f3 Nbd7 c4
e4 d6 d4 Nf6 f3 c5
e4 d6 d4 Nf6 f3 c5 Bb5+
e4 d6 d4 Nf6 f3 c5 Ne2
e4 d6 d4 Nf6 f3 c5 c3
e4 d6 d4 Nf6 f3 c5 d5
e4 d6 d4 Nf6 f3 c5 dxc5
e4 d6 d4 Nf6 f3 d5
e4 d6 d4 Nf6 f3 d5 Nc3
e4 d6 d4 Nf6 f3 d5 e5
e4 d6 d4 Nf6 f3 d5 exd5
e4 d6 d4 Nf6 f3 e5
e4 d6 d4 Nf6 f3 e5 Be3
e4 d6 d4 Nf6 f3 e5 Ne2
e4 d6 d4 Nf6 f3 e5 d5
e4 d6 d4 Nf6 f3 e5 dxe5
e4 d6 d4 Nf6 f3 g6
e4 d6 d4 Nf6 f3 g6 Be3
e4 d6 d4 Nf6 f3 g6 Nc3
e4 d6 d4 Nf6 f3 g6 Ne2
e4 d6 d4 Nf6 f3 g6 c4
e4 d6 d4 e5
e4 d6 d4 e5 Nc3
e4 d6 d4 e5 Ne2
e4 d6 d4 e5 Nf3
e4 d6 d4 e5 Nf3 Nc6
e4 d6 d4 e5 Nf3 Nc6 Bb5
e4 d6 d4 e5 Nf3 Nc6 Bc4
e4 d6 d4 e5 Nf3 Nc6 Nc3
e4 d6 d4 e5 Nf3 Nc6 d5
e4 d6 d4 e5 Nf3 Nc6 dxe5
e4 d6 d4 e5 Nf3 Nd7
e4 d6 d4 e5 Nf3 Nd7 Bc4
e4 d6 d4 e5 Nf3 Nd7 Nc3
e4 d6 d4 e5 Nf3 Nd7 c3
e4 d6 d4 e5 Nf3 Nd7 c4
e4 d6 d4 e5 Nf3 Nd7 dxe5
e4 d6 d4 e5 Nf3 Nf6
e4 d6 d4 e5 Nf3 Nf6 Bc4
e4 d6 d4 e5 Nf3 Nf6 Nc3
e4 d6 d4 e5 Nf3 Nf6 dxe5
e4 d6 d4 e5 Nf3 Qe7
e4 d6 d4 e5 Nf3 Qe7 Bc4
e4 d6 d4 e5 Nf3 Qe7 Bd3
e4 d6 d4 e5 Nf3 Qe7 Nc3
e4 d6 d4 e5 Nf3 Qe7 dxe5
e4 d6 d4 e5 Nf3 exd4
e4 d6 d4 e5 Nf3 exd4 Nxd4
e4 d6 d4 e5 Nf3 exd4 Qxd4
e4 d6 d4 e5 c3
e4 d6 d4 e5 dxe5
e4 d6 d4 e5 dxe5 dxe5
e4 d6 d4 e5 dxe5 dxe5 Qxd8+
e4 d6 d4 g6
e4 d6 d4 g6 Nc3
e4 d6 d4 g6 Nc3 Bg7
e4 d6 d4 g6 Nc3 Bg7 Be3
e4 d6 d4 g6 Nc3 Bg7 Bg5
e4 d6 d4 g6 Nc3 Bg7 Nf3
e4 d6 d4 g6 Nc3 Bg7 f4
e4 d6 d4 g6 Nc3 Bg7 g3
e4 d6 d4 g6 Nc3 Nf6
e4 d6 d4 g6 Nc3 Nf6 Be3
e4 d6 d4 g6 Nc3 Nf6 Bg5
e4 d6 d4 g6 Nc3 Nf6 Nf3
e4 d6 d4 g6 Nc3 Nf6 f4
e4 d6 d4 g6 Nc3 Nf6 g3
e4 d6 d4 g6 Nc3 a6
e4 d6 d4 g6 Nc3 a6 Be3
e4 d6 d4 g6 Nc3 a6 Nf3
e4 d6 d4 g6 Nc3 a6 a4
e4 d6 d4 g6 Nc3 a6 f4
e4 d6 d4 g6 Nc3 a6 g3
e4 d6 d4 g6 Nc3 c6
e4 d6 d4 g6 Nc3 c6 Bc4
e4 d6 d4 g6 Nc3 c6 Be3
e4 d6 d4 g6 Nc3 c6 Nf3
e4 d6 d4 g6 Nc3 c6 a4
e4 d6 d4 g6 Nc3 c6 f4
e4 d6 d4 g6 Nf3
e4 d6 d4 g6 Nf3 Bg7
e4 d6 d4 g6 Nf3 Bg7 Bc4
e4 d6 d4 g6 Nf3 Bg7 Bd3
e4 d6 d4 g6 Nf3 Bg7 Be2
e4 d6 d4 g6 Nf3 Bg7 Nc3
e4 d6 d4 g6 Nf3 Bg7 c3
e4 d6 d4 g6 Nf3 Nf6
e4 d6 d4 g6 Nf3 Nf6 Bd3
e4 d6 d4 g6 Nf3 Nf6 Nbd2
e4 d6 d4 g6 Nf3 Nf6 Nc3
e4 d6 d4 g6 Nf3 Nf6 e5
e4 d6 d4 g6 c3
e4 d6 d4 g6 c3 Bg7
e4 d6 d4 g6 c3 Bg7 Bc4
e4 d6 d4 g6 c3 Bg7 Bd3
e4 d6 d4 g6 c3 Bg7 Bg5
e4 d6 d4 g6 c3 Bg7 Nf3
e4 d6 d4 g6 c3 Bg7 f4
e4 d6 d4 g6 c3 Nf6
e4 d6 d4 g6 c3 Nf6 Bd3
e4 d6 d4 g6 c3 Nf6 Nd2
e4 d6 d4 g6 c3 Nf6 Qc2
e4 d6 d4 g6 c3 Nf6 f3
e4 d6 d4 g6 c4
e4 d6 d4 g6 c4 Bg7
e4 d6 d4 g6 c4 Bg7 Nc3
e4 d6 d4 g6 c4 Bg7 Ne2
e4 d6 d4 g6 c4 Bg7 Nf3
e4 d6 d4 g6 c4 Nd7
e4 d6 d4 g6 c4 Nd7 Nc3
e4 d6 d4 g6 c4 Nf6
e4 d6 d4 g6 c4 Nf6 Nc3
e4 d6 d4 g6 c4 e5
e4 d6 d4 g6 c4 e5 Nc3
e4 d6 d4 g6 c4 e5 Ne2
e4 d6 d4 g6 c4 e5 Nf3
e4 d6 d4 g6 c4 e5 d5
e4 d6 d4 g6 c4 e5 dxe5
e4 d6 d4 g6 f4
e4 d6 d4 g6 f4 Bg7
e4 d6 d4 g6 f4 Bg7 Nc3
e4 d6 d4 g6 f4 Bg7 Nf3
e4 d6 d4 g6 f4 Bg7 c3
e4 d6 d4 g6 f4 Nf6
e4 d6 d4 g6 f4 c5
e4 d6 d4 g6 f4 c6
e4 d6 d4 g6 f4 d5
e4 e5
e4 e5 Bc4
e4 e5 Bc4 Bc5
e4 e5 Bc4 Bc5 Nc3
e4 e5 Bc4 Bc5 Nc3 Nc6
e4 e5 Bc4 Bc5 Nc3 Nf6
e4 e5 Bc4 Bc5 Nc3 Nf6 Nf3
e4 e5 Bc4 Bc5 Nc3 Nf6 Nge2
e4 e5 Bc4 Bc5 Nc3 Nf6 d3
e4 e5 Bc4 Bc5 Nc3 Nf6 f4
e4 e5 Bc4 Bc5 Nc3 d6
e4 e5 Bc4 Bc5 Nc3 d6 Nf3
e4 e5 Bc4 Bc5 Nc3 d6 d3
e4 e5 Bc4 Bc5 Nf3
e4 e5 Bc4 Bc5 Nf3 Nc6
e4 e5 Bc4 Bc5 Nf3 Nc6 Nc3
e4 e5 Bc4 Bc5 Nf3 Nc6 O-O
e4 e5 Bc4 Bc5 Nf3 Nc6 b4
e4 e5 Bc4 Bc5 Nf3 Nc6 c3
e4 e5 Bc4 Bc5 Nf3 Nc6 d3
e4 e5 Bc4 Bc5 Nf3 d6
e4 e5 Bc4 Bc5 c3
e4 e5 Bc4 Bc5 d3
e4 e5 Bc4 Nc6
e4 e5 Bc4 Nc6 Nc3
e4 e5 Bc4 Nc6 Nc3 Bc5
e4 e5 Bc4 Nc6 Nc3 Bc5 Nf3
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 Kf8
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6 Qf3
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6 Qf3 Nf6
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6 Qf3 Nf6 Nd5
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6 Qf3 Nf6 Nge2
e4 e5 Bc4 Nc6 Nc3 Bc5 Qg4 g6 Qg3
e4 e5 Bc4 Nc6 Nc3 Bc5 d3
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 Bg5
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 Bg5 Na5
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 Bg5 h6
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 Bg5 h6 Be3
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 Bg5 h6 Bh4
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 O-O
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 O-O Nf3
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 O-O f5
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 d6
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 d6 Nf3
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 Nf6 f4 d6 f5
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 d6
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 d6 Na4
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 d6 Na4 Bb6
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 d6 Na4 Nge7
e4 e5 Bc4 Nc6 Nc3 Bc5 d3 d6 f4
e4 e5 Bc4 Nc6 Nc3 Nf6
e4 e5 Bc4 Nc6 Nc3 Nf6 Nf3
e4 e5 Bc4 Nc6 Nc3 Nf6 d3
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Bg5
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Bg5 d6
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Bg5 h6
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Bg5 h6 Bh4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Bg5 h6 Bxf6
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2 Na5
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2 Na5 O-O
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2 Na5 a3
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2 d5
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bb4 Ne2 d5 exd5
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2 Nxc4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2 Nxc4 dxc4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2 c6
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2 c6 O-O
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Nge2 c6 a4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3 Nxc4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3 Nxc4 dxc4
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3 c6
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3 c6 Nge2
e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Na5 Qf3 c6 a4
e4 e5 Bc4 Nc6 Nc3 Nf6 f4
e4 e5 Bc4 Nc6 Nc3 Nf6 f4 Bc5
e4 e5 Bc4 Nc6 Nc3 Nf6 f4 Nxe4
e4 e5 Bc4 Nc6 Nc3 d6
e4 e5 Bc4 Nc6 Nc3 d6 Nf3
e4 e5 Bc4 Nc6 Nc3 d6 Nge2
e4 e5 Bc4 Nc6 Nc3 d6 d3
e4 e5 Bc4 Nc6 Nc3 d6 f4
e4 e5 Bc4 Nc6 Nf3
e4 e5 Bc4 Nc6 Nf3 Bc5
e4 e5 Bc4 Nc6 Nf3 Bc5 Nc3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 O-O
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 O-O c3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 O-O h3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 d6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 d6 a4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d3 d6 c3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4 Bxd4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4 Bxd4 Nxd4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4 exd4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4 exd4 c3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O Nf6 d4 exd4 e5
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Bb6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Bb6 a4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Bb6 d3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Nf6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Nf6 d3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 c3 Nf6 d4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 d3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 d3 Nf6
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 d3 Nf6 a4
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 d3 Nf6 c3
e4 e5 Bc4 Nc6 Nf3 Bc5 O-O d6 d3 h6
e4 e5 Bc4 Nc6 Nf3 Bc5 b4
e4 e5 Bc4 Nc6 Nf3 Bc5 c3
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 a6
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 a6 Bb3
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 a6 O-O
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 d6
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 d6 Bb3
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 d6 O-O
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d4
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d4 exd4
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d4 exd4 cxd4
e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d4 exd4 e5
e4 e5 Bc4 Nc6 Nf3 Bc5 d3
e4 e5 Bc4 Nc6 Nf3 Be7
e4 e5 Bc4 Nc6 Nf3 Be7 Nc3
e4 e5 Bc4 Nc6 Nf3 Be7 O-O
e4 e5 Bc4 Nc6 Nf3 Be7 c3
e4 e5 Bc4 Nc6 Nf3 Be7 d3
e4 e5 Bc4 Nc6 Nf3 Be7 d4
e4 e5 Bc4 Nc6 Nf3 Nf6
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Bxf7+
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Bxf7+ Ke7
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Nxf7
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Nxf7 Bxf2+
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kf1
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 Na5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 Na5 Bb5+
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 Na5 d3
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 b5
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 b5 Bf1
e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 exd5 b5 Bxb5
e4 e5 Bc4 Nc6 Nf3 Nf6 d3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O O-O c3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O O-O h3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O d6
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O d6 a4
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 O-O d6 c3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 a6
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 a6 Bb3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 a6 O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 d6
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 d6 Bb3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5 c3 d6 O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 O-O O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 O-O a3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 d6
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 d6 a3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 Nc3 d6 a4
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O O-O
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O O-O Bb3
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O O-O Re1
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O d6
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O d6 a4
e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Be7 O-O d6 c3
e4 e5 Bc4 Nc6 Nf3 Nf6 d4
e4 e5 Bc4 Nc6 Nf3 d6
e4 e5 Bc4 Nc6 Nf3 d6 Nc3
e4 e5 Bc4 Nc6 Nf3 d6 O-O
e4 e5 Bc4 Nc6 Nf3 d6 c3
e4 e5 Bc4 Nc6 Nf3 d6 d3
e4 e5 Bc4 Nc6 Nf3 d6 d4
e4 e5 Bc4 Nc6 c3
e4 e5 Bc4 Nc6 d3
e4 e5 Bc4 Nc6 d3 Bc5
e4 e5 Bc4 Nc6 d3 Bc5 Be3
e4 e5 Bc4 Nc6 d3 Bc5 Nc3
e4 e5 Bc4 Nc6 d3 Bc5 Nf3
e4 e5 Bc4 Nc6 d3 Bc5 c3
e4 e5 Bc4 Nc6 d3 Nf6
e4 e5 Bc4 Nc6 d3 Nf6 Nc3
e4 e5 Bc4 Nc6 d3 Nf6 Nf3
e4 e5 Bc4 Nc6 d3 Nf6 a3
e4 e5 Bc4 Nc6 d3 d6
e4 e5 Bc4 Nc6 f4
e4 e5 Bc4 Nf6
e4 e5 Bc4 Nf6 Nc3
e4 e5 Bc4 Nf6 Nc3 Bb4
e4 e5 Bc4 Nf6 Nc3 Bb4 Nf3
e4 e5 Bc4 Nf6 Nc3 Bb4 Nge2
e4 e5 Bc4 Nf6 Nc3 Bb4 Qf3
e4 e5 Bc4 Nf6 Nc3 Bb4 d3
e4 e5 Bc4 Nf6 Nc3 Bb4 f4
e4 e5 Bc4 Nf6 Nc3 Bc5
e4 e5 Bc4 Nf6 Nc3 Bc5 Nf3
e4 e5 Bc4 Nf6 Nc3 Bc5 Nge2
e4 e5 Bc4 Nf6 Nc3 Bc5 d3
e4 e5 Bc4 Nf6 Nc3 Bc5 f4
e4 e5 Bc4 Nf6 Nc3 Nc6
e4 e5 Bc4 Nf6 Nc3 Nc6 Nf3
e4 e5 Bc4 Nf6 Nc3 Nc6 d3
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Bg5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Bg5 d6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Bg5 h6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Bg5 h6 Bh4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Bg5 h6 Bxf6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2 Na5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2 Na5 O-O
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2 Na5 a3
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2 d5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Bb4 Ne2 d5 exd5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 Nxc4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 Nxc4 dxc4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 Nxc4 dxc4 Bc5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 Nxc4 dxc4 d6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 O-O
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 O-O Be7
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 O-O b5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 a4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 a4 Nxc4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Nge2 c6 a4 d5
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 Nxc4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 Nxc4 dxc4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 Nxc4 dxc4 Bb4
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 Nxc4 dxc4 d6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 c6
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 c6 Nge2
e4 e5 Bc4 Nf6 Nc3 Nc6 d3 Na5 Qf3 c6 a4
e4 e5 Bc4 Nf6 Nc3 Nc6 f4
e4 e5 Bc4 Nf6 Nc3 Nc6 f4 Bc5
e4 e5 Bc4 Nf6 Nc3 Nc6 f4 Nxe4
e4 e5 Bc4 Nf6 Nc3 Nxe4
e4 e5 Bc4 Nf6 Nc3 Nxe4 Bxf7+
e4 e5 Bc4 Nf6 Nc3 Nxe4 Nf3
e4 e5 Bc4 Nf6 Nc3 Nxe4 Nxe4
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Be7
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Be7 Qxe5
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Nc6
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Bb3 Nc6 d4
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Qxe5+
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Qxe5+ Be7
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Qxe5+ Qe7
e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+
e4 e5 Bc4 Nf6 Nc3 c6
e4 e5 Bc4 Nf6 Nc3 c6 Nf3
e4 e5 Bc4 Nf6 Nc3 c6 d4
e4 e5 Bc4 Nf6 Qe2
e4 e5 Bc4 Nf6 Qe2 Bc5
e4 e5 Bc4 Nf6 Qe2 Bc5 Nf3
e4 e5 Bc4 Nf6 Qe2 Bc5 d3
e4 e5 Bc4 Nf6 Qe2 Be7
e4 e5 Bc4 Nf6 Qe2 Nc6
e4 e5 Bc4 Nf6 Qe2 Nc6 Nf3
e4 e5 Bc4 Nf6 Qe2 Nc6 c3
e4 e5 Bc4 Nf6 d3
e4 e5 Bc4 Nf6 d3 Bc5
e4 e5 Bc4 Nf6 d3 Bc5 Nc3
e4 e5 Bc4 Nf6 d3 Bc5 Nf3
e4 e5 Bc4 Nf6 d3 Be7
e4 e5 Bc4 Nf6 d3 Be7 Nc3
e4 e5 Bc4 Nf6 d3 Be7 Nf3
e4 e5 Bc4 Nf6 d3 Be7 f4
e4 e5 Bc4 Nf6 d3 Nc6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bh4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bh4 Na5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bh4 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bxf6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bxf6 Bxc3+
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Bg5 h6 Bxf6 Qxf6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 Na5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 Na5 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 Na5 a3
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 d5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 d5 exd5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Bb4 Ne2 d5 exd5 Nxd5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 Nxc4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 Nxc4 dxc4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 Nxc4 dxc4 Bc5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 Nxc4 dxc4 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 O-O Be7
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 O-O b5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 a4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 a4 Nxc4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Nge2 c6 a4 d5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 Nxc4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 Nxc4 dxc4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 Nxc4 dxc4 Bb4
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 Nxc4 dxc4 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 c6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 c6 Nge2
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 c6 Nge2 b5
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 c6 Nge2 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nc3 Na5 Qf3 c6 a4
e4 e5 Bc4 Nf6 d3 Nc6 Nf3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O c3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O c3 d5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O c3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O h3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O h3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O O-O h3 h6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 a4
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 a4 a5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 a4 a6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 c3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 c3 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 O-O d6 c3 a6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 Bb3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 Bb3 Ba7
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 Bb3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 O-O Ba7
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 a6 O-O d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 Bb3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 Bb3 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 Bb3 a6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 O-O O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Bc5 c3 d6 O-O a6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 O-O O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 O-O O-O d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 O-O a3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 O-O a3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a3 Bg4
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a3 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a4
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a4 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 Nc3 d6 a4 a5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O Bb3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O Bb3 d5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O Bb3 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O Re1
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O O-O Re1 d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 a4
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 a4 Be6
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 a4 O-O
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 c3
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 c3 Na5
e4 e5 Bc4 Nf6 d3 Nc6 Nf3 Be7 O-O d6 c3 O-O
e4 e5 Bc4 Nf6 d3 Nc6 a3
e4 e5 Bc4 Nf6 d3 c6
e4 e5 Bc4 Nf6 d3 c6 Bb3
e4 e5 Bc4 Nf6 d3 c6 Bb3 Be7
e4 e5 Bc4 Nf6 d3 c6 Bb3 Be7 Nc3
e4 e5 Bc4 Nf6 d3 c6 Bb3 Be7 Nf3
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 Nc3
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 Nc3 d4
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 Nc3 dxe4
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 exd5
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 exd5 Nxd5
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 Bd6 exd5 cxd5
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a3
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a3 Bd6
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a3 a4
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a4
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a4 Bb4+
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Nf3 a5 a4 Bd6
e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 Qe2
e4 e5 Bc4 Nf6 d3 c6 Nf3
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 O-O Nbd2
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 O-O O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 O-O O-O d6
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 d6
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 d6 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 Bb3 d6 c3
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O Qc7
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O Qc7 Bb3
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O Qc7 Re1
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O Qc7 Re1 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O Qc7 Re1 d6
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 Re1
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 Re1 Nbd7
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 Re1 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 c3
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 c3 Nbd7
e4 e5 Bc4 Nf6 d3 c6 Nf3 Be7 O-O d6 c3 O-O
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 d4
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 dxe4
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 exd5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 exd5 Nxd5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 exd5 cxd5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a3
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a3 Bd6
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a3 a4
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a4
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a4 Bb4+
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 a5 a4 Bd6
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb3
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb3 Bb4+
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb3 Nc6
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb5+
e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb5+ Bd7
e4 e5 Bc4 Nf6 d3 c6 Qe2
e4 e5 Bc4 Nf6 d4
e4 e5 Bc4 Nf6 d4 Nc6
e4 e5 Bc4 Nf6 d4 Nc6 Nf3
e4 e5 Bc4 Nf6 d4 Nc6 d5
e4 e5 Bc4 Nf6 d4 Nxe4
e4 e5 Bc4 Nf6 d4 exd4
e4 e5 Bc4 Nf6 d4 exd4 Nf3
e4 e5 Bc4 Nf6 d4 exd4 Qxd4
e4 e5 Nc3
e4 e5 Nc3 Bc5
e4 e5 Nc3 Bc5 Bc4
e4 e5 Nc3 Bc5 Bc4 Nc6
e4 e5 Nc3 Bc5 Bc4 Nf6
e4 e5 Nc3 Bc5 Bc4 Nf6 Nf3
e4 e5 Nc3 Bc5 Bc4 Nf6 Nge2
e4 e5 Nc3 Bc5 Bc4 Nf6 d3
e4 e5 Nc3 Bc5 Bc4 Nf6 f4
e4 e5 Nc3 Bc5 Bc4 d6
e4 e5 Nc3 Bc5 Bc4 d6 Nf3
e4 e5 Nc3 Bc5 Bc4 d6 d3
e4 e5 Nc3 Bc5 Na4
e4 e5 Nc3 Bc5 Nf3
e4 e5 Nc3 Bc5 Nf3 Nc6
e4 e5 Nc3 Bc5 Nf3 d6
e4 e5 Nc3 Bc5 Nf3 d6 Bc4
e4 e5 Nc3 Bc5 Nf3 d6 Na4
e4 e5 Nc3 Bc5 Nf3 d6 d4
e4 e5 Nc3 Bc5 f4
e4 e5 Nc3 Bc5 f4 Bxg1
e4 e5 Nc3 Bc5 f4 d6
e4 e5 Nc3 Bc5 f4 d6 Nf3
e4 e5 Nc3 Bc5 f4 d6 fxe5
e4 e5 Nc3 Bc5 g3
e4 e5 Nc3 Bc5 g3 Nc6
e4 e5 Nc3 Bc5 g3 Nf6
e4 e5 Nc3 Bc5 g3 d6
e4 e5 Nc3 Nc6
e4 e5 Nc3 Nc6 Bc4
e4 e5 Nc3 Nc6 Bc4 Bc5
e4 e5 Nc3 Nc6 Bc4 Bc5 Nf3
e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4
e4 e5 Nc3 Nc6 Bc4 Bc5 d3
e4 e5 Nc3 Nc6 Bc4 Nf6
e4 e5 Nc3 Nc6 Bc4 Nf6 Nf3
e4 e5 Nc3 Nc6 Bc4 Nf6 d3
e4 e5 Nc3 Nc6 Bc4 Nf6 f4
e4 e5 Nc3 Nc6 Bc4 d6
e4 e5 Nc3 Nc6 Bc4 d6 Nf3
e4 e5 Nc3 Nc6 Bc4 d6 Nge2
e4 e5 Nc3 Nc6 Bc4 d6 d3
e4 e5 Nc3 Nc6 Bc4 d6 f4
e4 e5 Nc3 Nc6 Nf3
e4 e5 Nc3 Nc6 Nf3 Bc5
e4 e5 Nc3 Nc6 Nf3 Bc5 Bb5
e4 e5 Nc3 Nc6 Nf3 Bc5 Bc4
e4 e5 Nc3 Nc6 Nf3 Bc5 Nxe5
e4 e5 Nc3 Nc6 Nf3 Bc5 g3
e4 e5 Nc3 Nc6 Nf3 Nf6
e4 e5 Nc3 Nc6 Nf3 Nf6 Bb5
e4 e5 Nc3 Nc6 Nf3 Nf6 a3
e4 e5 Nc3 Nc6 Nf3 Nf6 d4
e4 e5 Nc3 Nc6 Nf3 Nf6 g3
e4 e5 Nc3 Nc6 Nf3 Nf6 h3
e4 e5 Nc3 Nc6 Nf3 d6
e4 e5 Nc3 Nc6 Nf3 d6 Bb5
e4 e5 Nc3 Nc6 Nf3 d6 Bc4
e4 e5 Nc3 Nc6 Nf3 d6 d4
e4 e5 Nc3 Nc6 Nf3 d6 g3
e4 e5 Nc3 Nc6 Nf3 d6 h3
e4 e5 Nc3 Nc6 Nf3 g6
e4 e5 Nc3 Nc6 Nf3 g6 Bb5
e4 e5 Nc3 Nc6 Nf3 g6 Bc4
e4 e5 Nc3 Nc6 Nf3 g6 d4
e4 e5 Nc3 Nc6 Nf3 g6 h4
e4 e5 Nc3 Nc6 f4
e4 e5 Nc3 Nc6 f4 Bb4
e4 e5 Nc3 Nc6 f4 Bc5
e4 e5 Nc3 Nc6 f4 Bc5 Nf3
e4 e5 Nc3 Nc6 f4 Bc5 fxe5
e4 e5 Nc3 Nc6 f4 d6
e4 e5 Nc3 Nc6 f4 exf4
e4 e5 Nc3 Nc6 f4 exf4 Bc4
e4 e5 Nc3 Nc6 f4 exf4 Nf3
e4 e5 Nc3 Nc6 f4 exf4 d4
e4 e5 Nc3 Nc6 g3
e4 e5 Nc3 Nc6 g3 Bc5
e4 e5 Nc3 Nc6 g3 Bc5 Bg2
e4 e5 Nc3 Nc6 g3 Bc5 d3
e4 e5 Nc3 Nc6 g3 Nf6
e4 e5 Nc3 Nc6 g3 Nf6 Bg2
e4 e5 Nc3 Nc6 g3 d6
e4 e5 Nc3 Nc6 g3 g6
e4 e5 Nc3 Nc6 g3 g6 Bg2
e4 e5 Nc3 Nc6 g3 g6 Nge2
e4 e5 Nc3 Nc6 g3 h5
e4 e5 Nc3 Nc6 g3 h5 Nf3
e4 e5 Nc3 Nc6 g3 h5 h3
e4 e5 Nc3 Nf6
e4 e5 Nc3 Nf6 Bc4
e4 e5 Nc3 Nf6 Bc4 Bb4
e4 e5 Nc3 Nf6 Bc4 Bb4 Nf3
e4 e5 Nc3 Nf6 Bc4 Bb4 Nge2
e4 e5 Nc3 Nf6 Bc4 Bb4 Qf3
e4 e5 Nc3 Nf6 Bc4 Bb4 d3
e4 e5 Nc3 Nf6 Bc4 Bb4 f4
e4 e5 Nc3 Nf6 Bc4 Bc5
e4 e5 Nc3 Nf6 Bc4 Bc5 Nf3
e4 e5 Nc3 Nf6 Bc4 Bc5 Nge2
e4 e5 Nc3 Nf6 Bc4 Bc5 d3
e4 e5 Nc3 Nf6 Bc4 Bc5 f4
e4 e5 Nc3 Nf6 Bc4 Nc6
e4 e5 Nc3 Nf6 Bc4 Nc6 Nf3
e4 e5 Nc3 Nf6 Bc4 Nc6 d3
e4 e5 Nc3 Nf6 Bc4 Nc6 f4
e4 e5 Nc3 Nf6 Bc4 Nxe4
e4 e5 Nc3 Nf6 Bc4 Nxe4 Bxf7+
e4 e5 Nc3 Nf6 Bc4 Nxe4 Nf3
e4 e5 Nc3 Nf6 Bc4 Nxe4 Nxe4
e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5
e4 e5 Nc3 Nf6 Bc4 c6
e4 e5 Nc3 Nf6 Bc4 c6 Nf3
e4 e5 Nc3 Nf6 Bc4 c6 d4
e4 e5 Nc3 Nf6 Nf3
e4 e5 Nc3 Nf6 Nf3 Bb4
e4 e5 Nc3 Nf6 Nf3 Bb4 Bc4
e4 e5 Nc3 Nf6 Nf3 Bb4 Nd5
e4 e5 Nc3 Nf6 Nf3 Bb4 Nxe5
e4 e5 Nc3 Nf6 Nf3 Bb4 a3
e4 e5 Nc3 Nf6 Nf3 Bb4 d3
e4 e5 Nc3 Nf6 Nf3 Nc6
e4 e5 Nc3 Nf6 Nf3 Nc6 Bb5
e4 e5 Nc3 Nf6 Nf3 Nc6 a3
e4 e5 Nc3 Nf6 Nf3 Nc6 d4
e4 e5 Nc3 Nf6 Nf3 Nc6 g3
e4 e5 Nc3 Nf6 Nf3 Nc6 h3
e4 e5 Nc3 Nf6 Nf3 d6
e4 e5 Nc3 Nf6 Nf3 d6 Bc4
e4 e5 Nc3 Nf6 Nf3 d6 d4
e4 e5 Nc3 Nf6 Nf3 d6 g3
e4 e5 Nc3 Nf6 d4
e4 e5 Nc3 Nf6 d4 d6
e4 e5 Nc3 Nf6 d4 exd4
e4 e5 Nc3 Nf6 d4 exd4 Qxd4
e4 e5 Nc3 Nf6 f4
e4 e5 Nc3 Nf6 f4 d5
e4 e5 Nc3 Nf6 f4 d5 exd5
e4 e5 Nc3 Nf6 f4 d5 fxe5
e4 e5 Nc3 Nf6 f4 d6
e4 e5 Nc3 Nf6 f4 d6 Bc4
e4 e5 Nc3 Nf6 f4 d6 Nf3
e4 e5 Nc3 Nf6 g3
e4 e5 Nc3 Nf6 g3 Bb4
e4 e5 Nc3 Nf6 g3 Bb4 Bg2
e4 e5 Nc3 Nf6 g3 Bb4 Nge2
e4 e5 Nc3 Nf6 g3 Bc5
e4 e5 Nc3 Nf6 g3 Bc5 Bg2
e4 e5 Nc3 Nf6 g3 Nc6
e4 e5 Nc3 Nf6 g3 Nc6 Bg2
e4 e5 Nc3 Nf6 g3 c6
e4 e5 Nc3 Nf6 g3 c6 Bg2
e4 e5 Nc3 Nf6 g3 c6 Nf3
e4 e5 Nc3 Nf6 g3 c6 Nge2
e4 e5 Nc3 Nf6 g3 c6 d4
e4 e5 Nc3 Nf6 g3 d5
e4 e5 Nc3 Nf6 g3 d5 exd5
e4 e5 Nc3 d6
e4 e5 Nc3 d6 Bc4
e4 e5 Nc3 d6 Bc4 Be6
e4 e5 Nc3 d6 Bc4 Be7
e4 e5 Nc3 d6 Bc4 Nc6
e4 e5 Nc3 d6 Bc4 Nf6
e4 e5 Nc3 d6 Bc4 Nf6 Nf3
e4 e5 Nc3 d6 Bc4 Nf6 d3
e4 e5 Nc3 d6 Bc4 Nf6 f4
e4 e5 Nc3 d6 Bc4 c6
e4 e5 Nc3 d6 Nf3
e4 e5 Nc3 d6 Nf3 Be7
e4 e5 Nc3 d6 Nf3 Nc6
e4 e5 Nc3 d6 Nf3 Nf6
e4 e5 Nc3 d6 Nf3 Nf6 Bc4
e4 e5 Nc3 d6 Nf3 Nf6 d4
e4 e5 Nc3 d6 Nf3 Nf6 g3
e4 e5 Nc3 d6 Nf3 c5
e4 e5 Nc3 d6 Nf3 c6
e4 e5 Nc3 d6 d4
e4 e5 Nc3 d6 f4
e4 e5 Nc3 d6 f4 Nc6
e4 e5 Nc3 d6 f4 Nf6
e4 e5 Nc3 d6 f4 exf4
e4 e5 Nc3 d6 f4 exf4 Bc4
e4 e5 Nc3 d6 f4 exf4 Nf3
e4 e5 Nc3 d6 f4 exf4 d4
e4 e5 Nc3 d6 g3
e4 e5 Nc3 d6 g3 Nc6
e4 e5 Nc3 d6 g3 Nf6
e4 e5 Nc3 d6 g3 c6
e4 e5 Nc3 d6 g3 f5
e4 e5 Nc3 d6 g3 g6
e4 e5 Nf3
e4 e5 Nf3 Nc6
e4 e5 Nf3 Nc6 Bb5
e4 e5 Nf3 Nc6 Bb5 Nf6
e4 e5 Nf3 Nc6 Bb5 Nf6 Nc3
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe4 Qe1
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe4 Qe2
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe4 Qe2 Nxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe5 d4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe5 d4 a6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 Nxe5 Nxe5 d4 c6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 Nxe4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 O-O d3
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 O-O d4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 O-O d4 Bb6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 a4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 a4 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 a4 a6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 d5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 dxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 dxe5 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 dxe5 d5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5
e4 e5 Nf3 Nc6 Bb5 Nf6 Qe2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 Nbd2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 Nbd2 Nd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 Nbd2 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 O-O Nd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 O-O Qe7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O Nbd2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O Nbd2 Re8
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O Nbd2 d6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d5
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5 Nbd2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5 Nbd2 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5 Nbd2 dxe4
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5 exd5
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 d5 exd5 Qxd5
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 Re1
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 Re1 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 Re1 g6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 c3
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 c3 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Bd7 c3 g6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 Re1
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 Re1 Bd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 Re1 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 c3
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 c3 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 O-O Be7 c3 a6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 Nbd2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 Nbd2 Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 Nbd2 g6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 O-O Be7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 Bd7 O-O g6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 Nbd2
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 Nbd2 Bd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 Nbd2 Bg7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 O-O
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 O-O Bd7
e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c3 g6 O-O Bg7
e4 e5 Nf3 Nc6 Bb5 Nge7
e4 e5 Nf3 Nc6 Bb5 Nge7 Nc3
e4 e5 Nf3 Nc6 Bb5 Nge7 O-O
e4 e5 Nf3 Nc6 Bb5 Nge7 c3
e4 e5 Nf3 Nc6 Bb5 Nge7 d4
e4 e5 Nf3 Nc6 Bb5 a6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3 b5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3 d6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bb7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bc5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 b5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 b5 Bb3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 b5 Bb3 Bc5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 b5 Bb3 Be7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c3 Be7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c3 g6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c4
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c4 Be7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c4 g6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 c3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 c3 Nge7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 c3 g6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 d4
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 d4 Nf6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bd7 d4 b5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 c3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 c3 Nf6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 c3 Qf6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 h3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 h3 Bh5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 O-O Bg4 h3 h5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 O-O
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 O-O Nge7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 O-O g6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4 Nge7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4 g6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 d3
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 d3 Be7
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 d3 Nf6
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 exf5
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 exf5 Bxf5
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 Qd6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 Qd6 d3
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 Qd6 d4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 Qd6 d4 exd4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6 d3
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6 d4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6 d4 Bg4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6 d4 exd4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 d3
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 d3 Bd6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 d3 Qf6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 Bh5
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 Bg4
e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4
e4 e5 Nf3 Nc6 Bb5 f5
e4 e5 Nf3 Nc6 Bb5 f5 Bxc6
e4 e5 Nf3 Nc6 Bb5 f5 Nc3
e4 e5 Nf3 Nc6 Bb5 f5 d3
e4 e5 Nf3 Nc6 Bb5 f5 d4
e4 e5 Nf3 Nc6 Bb5 g6
e4 e5 Nf3 Nc6 Bb5 g6 Bxc6
e4 e5 Nf3 Nc6 Bb5 g6 Nc3
e4 e5 Nf3 Nc6 Bb5 g6 O-O
e4 e5 Nf3 Nc6 Bb5 g6 c3
e4 e5 Nf3 Nc6 Bb5 g6 d4
e4 e5 Nf3 Nc6 Bc4
e4 e5 Nf3 Nc6 Bc4 Bc5
e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O c3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O c3 d5
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O c3 d6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O h3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O h3 d6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O h3 h6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 a4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 a4 a5
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 a4 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 c3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 e5
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 e5 Ng4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 e5 d5
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Bb6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Bb6 a4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Bb6 d3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Bb6 d3 Nf6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Bb6 d3 h6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d3 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d3 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d4 Bb6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 c3 Nf6 d4 exd4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 a4
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 a4 a5
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 a4 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 c3
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 c3 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 Nf6 c3 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 O-O d6 d3 h6
e4 e5 Nf3 Nc6 Bc4 Bc5 b4
e4 e5 Nf3 Nc6 Bc4 Bc5 c3
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 Bb3
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 Bb3 Ba7
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 Bb3 d6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O Ba7
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O d6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Bb3
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Bb3 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Bb3 a6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5
e4 e5 Nf3 Nc6 Bc4 Bc5 d3
e4 e5 Nf3 Nc6 Bc4 Be7
e4 e5 Nf3 Nc6 Bc4 Be7 Nc3
e4 e5 Nf3 Nc6 Bc4 Be7 O-O
e4 e5 Nf3 Nc6 Bc4 Be7 c3
e4 e5 Nf3 Nc6 Bc4 Be7 d3
e4 e5 Nf3 Nc6 Bc4 Be7 d4
e4 e5 Nf3 Nc6 Bc4 Nf6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Qe8
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 Rf8
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kf1
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ Bd7
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 Bg4
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 h6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bf1
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bf1 Nd4
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bf1 h6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bxb5
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bxb5 Qxd5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O c3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O c3 d5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O c3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O h3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O h3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O h3 h6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 a4
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 a4 a5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 a4 a6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 c3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 c3 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 c3 a6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 Bb3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 Bb3 Ba7
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 Bb3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 O-O Ba7
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 a6 O-O d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 Bb3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 Bb3 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 Bb3 a6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 O-O O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 O-O a6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O O-O d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O a3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O a3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a3 Bg4
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a3 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a4
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a4 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 d6 a4 a5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Bb3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Bb3 d5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Bb3 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 a4
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 a4 Be6
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 a4 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 c3
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 c3 Na5
e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O d6 c3 O-O
e4 e5 Nf3 Nc6 Bc4 Nf6 d4
e4 e5 Nf3 Nc6 Bc4 d6
e4 e5 Nf3 Nc6 Bc4 d6 Nc3
e4 e5 Nf3 Nc6 Bc4 d6 O-O
e4 e5 Nf3 Nc6 Bc4 d6 c3
e4 e5 Nf3 Nc6 Bc4 d6 d3
e4 e5 Nf3 Nc6 Bc4 d6 d4
e4 e5 Nf3 Nc6 Nc3
e4 e5 Nf3 Nc6 Nc3 Bc5
e4 e5 Nf3 Nc6 Nc3 Bc5 Bb5
e4 e5 Nf3 Nc6 Nc3 Bc5 Bc4
e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5
e4 e5 Nf3 Nc6 Nc3 Bc5 g3
e4 e5 Nf3 Nc6 Nc3 Nf6
e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5
e4 e5 Nf3 Nc6 Nc3 Nf6 a3
e4 e5 Nf3 Nc6 Nc3 Nf6 d4
e4 e5 Nf3 Nc6 Nc3 Nf6 g3
e4 e5 Nf3 Nc6 Nc3 Nf6 h3
e4 e5 Nf3 Nc6 Nc3 d6
e4 e5 Nf3 Nc6 Nc3 d6 Bb5
e4 e5 Nf3 Nc6 Nc3 d6 Bc4
e4 e5 Nf3 Nc6 Nc3 d6 d4
e4 e5 Nf3 Nc6 Nc3 d6 g3
e4 e5 Nf3 Nc6 Nc3 d6 h3
e4 e5 Nf3 Nc6 Nc3 g6
e4 e5 Nf3 Nc6 Nc3 g6 Bb5
e4 e5 Nf3 Nc6 Nc3 g6 Bc4
e4 e5 Nf3 Nc6 Nc3 g6 d4
e4 e5 Nf3 Nc6 Nc3 g6 h4
e4 e5 Nf3 Nc6 d4
e4 e5 Nf3 Nc6 d4 exd4
e4 e5 Nf3 Nc6 d4 exd4 Bc4
e4 e5 Nf3 Nc6 d4 exd4 Nxd4
e4 e5 Nf3 Nc6 d4 exd4 c3
e4 e5 Nf3 Nf6
e4 e5 Nf3 Nf6 Nc3
e4 e5 Nf3 Nf6 Nc3 Bb4
e4 e5 Nf3 Nf6 Nc3 Bb4 Bc4
e4 e5 Nf3 Nf6 Nc3 Bb4 Nd5
e4 e5 Nf3 Nf6 Nc3 Bb4 Nxe5
e4 e5 Nf3 Nf6 Nc3 Bb4 a3
e4 e5 Nf3 Nf6 Nc3 Bb4 d3
e4 e5 Nf3 Nf6 Nc3 Nc6
e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5
e4 e5 Nf3 Nf6 Nc3 Nc6 a3
e4 e5 Nf3 Nf6 Nc3 Nc6 d4
e4 e5 Nf3 Nf6 Nc3 Nc6 g3
e4 e5 Nf3 Nf6 Nc3 Nc6 h3
e4 e5 Nf3 Nf6 Nc3 d6
e4 e5 Nf3 Nf6 Nc3 d6 Bc4
e4 e5 Nf3 Nf6 Nc3 d6 d4
e4 e5 Nf3 Nf6 Nc3 d6 g3
e4 e5 Nf3 Nf6 Nxe5
e4 e5 Nf3 Nf6 Nxe5 Nxe4
e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2
e4 e5 Nf3 Nf6 Nxe5 Nxe4 d3
e4 e5 Nf3 Nf6 Nxe5 Nxe4 d4
e4 e5 Nf3 Nf6 Nxe5 d6
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nf6
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 bxc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 bxc3 Be7
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 bxc3 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 dxc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 dxc3 Be7
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Nc3 Nxc3 dxc3 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 Ne3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 Ne3 Nf6
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 Ne3 c6
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 d3
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 d3 Nc5
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 d3 Nf6
e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nd3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nf6
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nf6 d4
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nf6 d4 Be7
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nf6 d4 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Nc6
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7 Bd3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7 Bd3 Nf6
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7 Bd3 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7 c4
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6
e4 e5 Nf3 Nf6 d3
e4 e5 Nf3 Nf6 d3 Nc6
e4 e5 Nf3 Nf6 d3 Nc6 Be2
e4 e5 Nf3 Nf6 d3 Nc6 Nbd2
e4 e5 Nf3 Nf6 d3 Nc6 c3
e4 e5 Nf3 Nf6 d3 Nc6 c4
e4 e5 Nf3 Nf6 d3 Nc6 g3
e4 e5 Nf3 Nf6 d3 c6
e4 e5 Nf3 Nf6 d3 d5
e4 e5 Nf3 Nf6 d3 d5 Nbd2
e4 e5 Nf3 Nf6 d3 d5 exd5
e4 e5 Nf3 Nf6 d3 d6
e4 e5 Nf3 Nf6 d3 d6 Be2
e4 e5 Nf3 Nf6 d3 d6 Nbd2
e4 e5 Nf3 Nf6 d3 d6 c3
e4 e5 Nf3 Nf6 d3 d6 g3
e4 e5 Nf3 Nf6 d4
e4 e5 Nf3 Nf6 d4 Nxe4
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 Bxe4
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 Bxe4 Ng6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 Bxe4 d5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 dxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 dxe5 Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 Nxe5 dxe5 d5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 Nxe5 d5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 Nc5 Bc4
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 Nc5 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 d5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 d5 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 d5 exd6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6 dxe5 d5 exd6 Nxd6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 Nc3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 Nc3 Nxc3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 O-O Nd7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 O-O O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nc3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nc3 Nxc3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nc3 Nxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Be7 Nc3
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Be7 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Be7 O-O Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Be7 O-O O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 Be2
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 Be2 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 Be2 Ne6
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 O-O Be7
e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 O-O Nxd3
e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 Nxf2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 Nxf2 Bxf7+
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 Nxf2 Bxf7+ Kf8
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 Nxf2 Bxf7+ Kxf7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 d5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Qd5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Be7 Nc3
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Be7 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Be7 O-O Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Be7 O-O O-O
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 Be2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 Be2 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 Be2 Ne6
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 O-O
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 O-O Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Bd3 Nc5 O-O Nxd3
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Be2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Be2 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Be2 Nc6
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Nb3
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Nb3 Ne6
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Nb3 Nxb3
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Bxd2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Bxd2 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Bxd2 c5
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2 Be7
e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2 c5
e4 e5 Nf3 Nf6 d4 exd4
e4 e5 Nf3 Nf6 d4 exd4 e5
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Bb5
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4 d5
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4 d5 exd6
e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4 d5 exd6 Nxd6
e4 e5 Nf3 d6
e4 e5 Nf3 d6 Bc4
e4 e5 Nf3 d6 Bc4 Be6
e4 e5 Nf3 d6 Bc4 Be6 Bb3
e4 e5 Nf3 d6 Bc4 Be6 Bxe6
e4 e5 Nf3 d6 Bc4 Be6 d3
e4 e5 Nf3 d6 Bc4 Be7
e4 e5 Nf3 d6 Bc4 Be7 Nc3
e4 e5 Nf3 d6 Bc4 Be7 O-O
e4 e5 Nf3 d6 Bc4 Be7 c3
e4 e5 Nf3 d6 Bc4 Be7 d3
e4 e5 Nf3 d6 Bc4 Be7 d4
e4 e5 Nf3 d6 Bc4 Nc6
e4 e5 Nf3 d6 Bc4 Nc6 Nc3
e4 e5 Nf3 d6 Bc4 Nc6 O-O
e4 e5 Nf3 d6 Bc4 Nc6 c3
e4 e5 Nf3 d6 Bc4 Nc6 d3
e4 e5 Nf3 d6 Bc4 Nc6 d4
e4 e5 Nf3 d6 Bc4 Nf6
e4 e5 Nf3 d6 Bc4 Nf6 Nc3
e4 e5 Nf3 d6 Bc4 Nf6 Ng5
e4 e5 Nf3 d6 Bc4 Nf6 d3
e4 e5 Nf3 d6 Bc4 c6
e4 e5 Nf3 d6 Bc4 c6 Bb3
e4 e5 Nf3 d6 Bc4 c6 O-O
e4 e5 Nf3 d6 Bc4 c6 d3
e4 e5 Nf3 d6 Bc4 c6 d4
e4 e5 Nf3 d6 Nc3
e4 e5 Nf3 d6 Nc3 Be7
e4 e5 Nf3 d6 Nc3 Nc6
e4 e5 Nf3 d6 Nc3 Nf6
e4 e5 Nf3 d6 Nc3 Nf6 Bc4
e4 e5 Nf3 d6 Nc3 Nf6 d4
e4 e5 Nf3 d6 Nc3 Nf6 g3
e4 e5 Nf3 d6 Nc3 c5
e4 e5 Nf3 d6 Nc3 c6
e4 e5 Nf3 d6 d4
e4 e5 Nf3 d6 d4 Nc6
e4 e5 Nf3 d6 d4 Nc6 Bb5
e4 e5 Nf3 d6 d4 Nc6 Bc4
e4 e5 Nf3 d6 d4 Nc6 Nc3
e4 e5 Nf3 d6 d4 Nc6 d5
e4 e5 Nf3 d6 d4 Nc6 dxe5
e4 e5 Nf3 d6 d4 Nd7
e4 e5 Nf3 d6 d4 Nd7 Bc4
e4 e5 Nf3 d6 d4 Nd7 Nc3
e4 e5 Nf3 d6 d4 Nd7 c3
e4 e5 Nf3 d6 d4 Nd7 c4
e4 e5 Nf3 d6 d4 Nd7 dxe5
e4 e5 Nf3 d6 d4 Nf6
e4 e5 Nf3 d6 d4 Nf6 Bc4
e4 e5 Nf3 d6 d4 Nf6 Nc3
e4 e5 Nf3 d6 d4 Nf6 dxe5
e4 e5 Nf3 d6 d4 Qe7
e4 e5 Nf3 d6 d4 Qe7 Bc4
e4 e5 Nf3 d6 d4 Qe7 Bd3
e4 e5 Nf3 d6 d4 Qe7 Nc3
e4 e5 Nf3 d6 d4 Qe7 dxe5
e4 e5 Nf3 d6 d4 exd4
e4 e5 Nf3 d6 d4 exd4 Nxd4
e4 e5 Nf3 d6 d4 exd4 Qxd4
e4 e5 f4
e4 e5 f4 Bc5
e4 e5 f4 Bc5 Nc3
e4 e5 f4 Bc5 Nc3 Bxg1
e4 e5 f4 Bc5 Nc3 d6
e4 e5 f4 Bc5 Nc3 d6 Nf3
e4 e5 f4 Bc5 Nc3 d6 fxe5
e4 e5 f4 Bc5 Nf3
e4 e5 f4 Bc5 Nf3 d5
e4 e5 f4 Bc5 Nf3 d6
e4 e5 f4 Bc5 Nf3 d6 Bc4
e4 e5 f4 Bc5 Nf3 d6 Nc3
e4 e5 f4 Bc5 Nf3 d6 b4
e4 e5 f4 Bc5 Nf3 d6 c3
e4 e5 f4 Bc5 Nf3 d6 fxe5
e4 e5 f4 Bc5 Qh5
e4 e5 f4 Nc6
e4 e5 f4 Nc6 Bc4
e4 e5 f4 Nc6 Nc3
e4 e5 f4 Nc6 Nf3
e4 e5 f4 Nc6 Nf3 d6
e4 e5 f4 Nc6 Nf3 exf4
e4 e5 f4 Nc6 Nf3 f5
e4 e5 f4 Nc6 Nf3 f5 Bc4
e4 e5 f4 Nc6 Nf3 f5 Nc3
e4 e5 f4 Nc6 Nf3 f5 d4
e4 e5 f4 Nc6 Nf3 f5 exf5
e4 e5 f4 Qh4+
e4 e5 f4 Qh4+ g3
e4 e5 f4 Qh4+ g3 Qe7
e4 e5 f4 Qh4+ g3 Qe7 Nc3
e4 e5 f4 Qh4+ g3 Qe7 d3
e4 e5 f4 Qh4+ g3 Qe7 fxe5
e4 e5 f4 d5
e4 e5 f4 d5 Nf3
e4 e5 f4 d5 exd5
e4 e5 f4 d5 exd5 Bc5
e4 e5 f4 d5 exd5 c6
e4 e5 f4 d5 exd5 c6 Nc3
e4 e5 f4 d5 exd5 c6 Nf3
e4 e5 f4 d5 exd5 c6 Qe2
e4 e5 f4 d5 exd5 c6 d4
e4 e5 f4 d5 exd5 c6 dxc6
e4 e5 f4 d5 exd5 e4
e4 e5 f4 d5 exd5 e4 Nc3
e4 e5 f4 d5 exd5 e4 d3
e4 e5 f4 d5 exd5 exf4
e4 e5 f4 d5 exd5 exf4 Bb5+
e4 e5 f4 d5 exd5 exf4 Bc4
e4 e5 f4 d5 exd5 exf4 Nf3
e4 e5 f4 d5 exd5 exf4 Qf3
e4 e5 f4 exf4
e4 e5 f4 exf4 Bc4
e4 e5 f4 exf4 Bc4 Nc6
e4 e5 f4 exf4 Bc4 Nc6 Nc3
e4 e5 f4 exf4 Bc4 Nc6 Nf3
e4 e5 f4 exf4 Bc4 Nc6 d4
e4 e5 f4 exf4 Bc4 Ne7
e4 e5 f4 exf4 Bc4 Ne7 Nc3
e4 e5 f4 exf4 Bc4 Ne7 Nf3
e4 e5 f4 exf4 Bc4 Ne7 d4
e4 e5 f4 exf4 Bc4 Nf6
e4 e5 f4 exf4 Bc4 Nf6 Nc3
e4 e5 f4 exf4 Bc4 Nf6 Qe2
e4 e5 f4 exf4 Bc4 Nf6 d3
e4 e5 f4 exf4 Bc4 Qh4+
e4 e5 f4 exf4 Bc4 Qh4+ Kf1
e4 e5 f4 exf4 Bc4 d5
e4 e5 f4 exf4 Bc4 d5 Bxd5
e4 e5 f4 exf4 Bc4 d5 exd5
e4 e5 f4 exf4 Nc3
e4 e5 f4 exf4 Nc3 Nc6
e4 e5 f4 exf4 Nc3 Ne7
e4 e5 f4 exf4 Nc3 Qh4+
e4 e5 f4 exf4 Nc3 Qh4+ Ke2
e4 e5 f4 exf4 Nc3 c6
e4 e5 f4 exf4 Nc3 d6
e4 e5 f4 exf4 Nf3
e4 e5 f4 exf4 Nf3 Ne7
e4 e5 f4 exf4 Nf3 Ne7 Bc4
e4 e5 f4 exf4 Nf3 Ne7 Nc3
e4 e5 f4 exf4 Nf3 Ne7 Qe2
e4 e5 f4 exf4 Nf3 Ne7 d4
e4 e5 f4 exf4 Nf3 Nf6
e4 e5 f4 exf4 Nf3 Nf6 Nc3
e4 e5 f4 exf4 Nf3 Nf6 e5
e4 e5 f4 exf4 Nf3 d5
e4 e5 f4 exf4 Nf3 d5 exd5
e4 e5 f4 exf4 Nf3 d6
e4 e5 f4 exf4 Nf3 d6 Bc4
e4 e5 f4 exf4 Nf3 d6 Nc3
e4 e5 f4 exf4 Nf3 d6 d4
e4 e5 f4 exf4 Nf3 g5
e4 e5 f4 exf4 Nf3 g5 Bc4
e4 e5 f4 exf4 Nf3 g5 Nc3
e4 e5 f4 exf4 Nf3 g5 d4
e4 e5 f4 exf4 Nf3 g5 h4
e4 e6
e4 e6 Nf3
e4 e6 Nf3 c5
e4 e6 Nf3 c5 Nc3
e4 e6 Nf3 c5 Nc3 Nc6
e4 e6 Nf3 c5 Nc3 Nc6 Bb5
e4 e6 Nf3 c5 Nc3 Nc6 Be2
e4 e6 Nf3 c5 Nc3 Nc6 d4
e4 e6 Nf3 c5 Nc3 Nc6 g3
e4 e6 Nf3 c5 Nc3 a6
e4 e6 Nf3 c5 Nc3 a6 Be2
e4 e6 Nf3 c5 Nc3 a6 a4
e4 e6 Nf3 c5 Nc3 a6 d4
e4 e6 Nf3 c5 Nc3 a6 g3
e4 e6 Nf3 c5 Nc3 d6
e4 e6 Nf3 c5 Nc3 d6 Bb5+
e4 e6 Nf3 c5 Nc3 d6 d4
e4 e6 Nf3 c5 Nc3 d6 g3
e4 e6 Nf3 c5 b3
e4 e6 Nf3 c5 b3 Nc6
e4 e6 Nf3 c5 b3 Nc6 Bb2
e4 e6 Nf3 c5 b3 Nc6 Bb5
e4 e6 Nf3 c5 b3 Nf6
e4 e6 Nf3 c5 b3 Nf6 Nc3
e4 e6 Nf3 c5 b3 Nf6 e5
e4 e6 Nf3 c5 b3 a6
e4 e6 Nf3 c5 b3 a6 Bb2
e4 e6 Nf3 c5 b3 a6 c4
e4 e6 Nf3 c5 b3 a6 g3
e4 e6 Nf3 c5 b3 b6
e4 e6 Nf3 c5 b3 b6 Bb2
e4 e6 Nf3 c5 b3 b6 Bd3
e4 e6 Nf3 c5 b3 b6 c4
e4 e6 Nf3 c5 b3 b6 d4
e4 e6 Nf3 c5 b3 d6
e4 e6 Nf3 c5 b3 d6 Bb2
e4 e6 Nf3 c5 b3 d6 Bb5+
e4 e6 Nf3 c5 b3 d6 c4
e4 e6 Nf3 c5 b3 d6 d4
e4 e6 Nf3 c5 c3
e4 e6 Nf3 c5 c3 Nc6
e4 e6 Nf3 c5 c3 Nc6 Bb5
e4 e6 Nf3 c5 c3 Nc6 Be2
e4 e6 Nf3 c5 c3 Nc6 d3
e4 e6 Nf3 c5 c3 Nc6 d4
e4 e6 Nf3 c5 c3 Nf6
e4 e6 Nf3 c5 c3 Nf6 Bd3
e4 e6 Nf3 c5 c3 Nf6 d3
e4 e6 Nf3 c5 c3 Nf6 e5
e4 e6 Nf3 c5 c3 d5
e4 e6 Nf3 c5 c3 d5 e5
e4 e6 Nf3 c5 c3 d5 exd5
e4 e6 Nf3 c5 d3
e4 e6 Nf3 c5 d3 Nc6
e4 e6 Nf3 c5 d3 Nc6 Nbd2
e4 e6 Nf3 c5 d3 Nc6 c3
e4 e6 Nf3 c5 d3 Nc6 g3
e4 e6 Nf3 c5 d3 b6
e4 e6 Nf3 c5 d3 b6 Nbd2
e4 e6 Nf3 c5 d3 b6 g3
e4 e6 Nf3 c5 d3 d5
e4 e6 Nf3 c5 d3 d5 Nbd2
e4 e6 Nf3 c5 d3 d5 Qe2
e4 e6 Nf3 c5 d3 d6
e4 e6 Nf3 c5 d3 d6 c3
e4 e6 Nf3 c5 d3 d6 g3
e4 e6 Nf3 c5 d4
e4 e6 Nf3 c5 d4 cxd4
e4 e6 Nf3 c5 d4 cxd4 Nxd4
e4 e6 Nf3 d5
e4 e6 Nf3 d5 Nc3
e4 e6 Nf3 d5 Nc3 Bb4
e4 e6 Nf3 d5 Nc3 Bb4 Qe2
e4 e6 Nf3 d5 Nc3 Bb4 a3
e4 e6 Nf3 d5 Nc3 Bb4 e5
e4 e6 Nf3 d5 Nc3 Bb4 exd5
e4 e6 Nf3 d5 Nc3 Nc6
e4 e6 Nf3 d5 Nc3 Nf6
e4 e6 Nf3 d5 Nc3 Nf6 Qe2
e4 e6 Nf3 d5 Nc3 Nf6 e5
e4 e6 Nf3 d5 Nc3 Nf6 exd5
e4 e6 Nf3 d5 Nc3 d4
e4 e6 Nf3 d5 Nc3 d4 Ne2
e4 e6 Nf3 d5 Nc3 dxe4
e4 e6 Nf3 d5 Nc3 dxe4 Nxe4
e4 e6 Nf3 d5 e5
e4 e6 Nf3 d5 e5 Bd7
e4 e6 Nf3 d5 e5 Bd7 a3
e4 e6 Nf3 d5 e5 Bd7 c3
e4 e6 Nf3 d5 e5 Bd7 c4
e4 e6 Nf3 d5 e5 Bd7 d4
e4 e6 Nf3 d5 e5 Bd7 g3
e4 e6 Nf3 d5 e5 Ne7
e4 e6 Nf3 d5 e5 b6
e4 e6 Nf3 d5 e5 b6 c3
e4 e6 Nf3 d5 e5 b6 d4
e4 e6 Nf3 d5 e5 c5
e4 e6 Nf3 d5 e5 c5 b4
e4 e6 Nf3 d5 e5 c5 c3
e4 e6 Nf3 d5 e5 c5 d4
e4 e6 Nf3 d5 e5 c5 g3
e4 e6 Nf3 d5 exd5
e4 e6 Nf3 d5 exd5 exd5
e4 e6 Nf3 d5 exd5 exd5 Be2
e4 e6 Nf3 d5 exd5 exd5 d4
e4 e6 Qe2
e4 e6 Qe2 Be7
e4 e6 Qe2 Be7 Nf3
e4 e6 Qe2 Be7 Nf3 Nf6
e4 e6 Qe2 Be7 Nf3 d5
e4 e6 Qe2 Be7 Nf3 d5 d3
e4 e6 Qe2 Be7 Nf3 d5 e5
e4 e6 Qe2 Be7 b3
e4 e6 Qe2 Be7 d3
e4 e6 Qe2 Be7 f4
e4 e6 Qe2 Be7 g3
e4 e6 Qe2 Be7 g3 Nf6
e4 e6 Qe2 Be7 g3 d5
e4 e6 Qe2 Be7 g3 d5 Bg2
e4 e6 Qe2 Be7 g3 d5 d3
e4 e6 Qe2 Be7 g3 d5 e5
e4 e6 Qe2 Nc6
e4 e6 Qe2 Nc6 Nf3
e4 e6 Qe2 Nc6 Nf3 e5
e4 e6 Qe2 Nc6 Nf3 e5 Nc3
e4 e6 Qe2 Nc6 Nf3 e5 c3
e4 e6 Qe2 Nc6 Nf3 e5 g3
e4 e6 Qe2 Nc6 b3
e4 e6 Qe2 Nc6 c3
e4 e6 Qe2 Nc6 f4
e4 e6 Qe2 Nc6 g3
e4 e6 Qe2 c5
e4 e6 Qe2 c5 Nf3
e4 e6 Qe2 c5 Nf3 Nc6
e4 e6 Qe2 c5 Nf3 Nc6 b3
e4 e6 Qe2 c5 Nf3 Nc6 c3
e4 e6 Qe2 c5 Nf3 Nc6 d3
e4 e6 Qe2 c5 Nf3 Nc6 g3
e4 e6 Qe2 c5 Nf3 Nf6
e4 e6 Qe2 c5 Nf3 b6
e4 e6 Qe2 c5 Nf3 b6 g3
e4 e6 Qe2 c5 b3
e4 e6 Qe2 c5 b3 Nc6
e4 e6 Qe2 c5 b3 Nc6 Bb2
e4 e6 Qe2 c5 b3 Nc6 Nf3
e4 e6 Qe2 c5 b3 b6
e4 e6 Qe2 c5 d3
e4 e6 Qe2 c5 f4
e4 e6 Qe2 c5 f4 Be7
e4 e6 Qe2 c5 f4 Nc6
e4 e6 Qe2 c5 f4 Nc6 Nf3
e4 e6 Qe2 c5 f4 Nc6 c3
e4 e6 Qe2 c5 f4 Nf6
e4 e6 Qe2 c5 f4 d5
e4 e6 Qe2 c5 f4 g6
e4 e6 Qe2 c5 g3
e4 e6 Qe2 c5 g3 Nc6
e4 e6 Qe2 c5 g3 Nc6 Bg2
e4 e6 Qe2 c5 g3 Nc6 Nf3
e4 e6 Qe2 c5 g3 Nc6 c3
e4 e6 Qe2 c5 g3 b6
e4 e6 Qe2 c5 g3 d5
e4 e6 Qe2 c5 g3 g6
e4 e6 Qe2 d5
e4 e6 Qe2 d5 d3
e4 e6 Qe2 d5 exd5
e4 e6 Qe2 d5 exd5 Nf6
e4 e6 Qe2 d5 exd5 Qxd5
e4 e6 Qe2 d5 exd5 Qxd5 Nc3
e4 e6 Qe2 d5 exd5 Qxd5 Nf3
e4 e6 Qe2 e5
e4 e6 Qe2 e5 Nf3
e4 e6 Qe2 e5 Nf3 Nc6
e4 e6 Qe2 e5 Nf3 Nc6 Nc3
e4 e6 Qe2 e5 Nf3 Nc6 c3
e4 e6 Qe2 e5 Nf3 Nc6 g3
e4 e6 Qe2 e5 Nf3 d6
e4 e6 Qe2 e5 c3
e4 e6 Qe2 e5 f4
e4 e6 Qe2 e5 f4 d6
e4 e6 Qe2 e5 f4 exf4
e4 e6 Qe2 e5 g3
e4 e6 d3
e4 e6 d3 c5
e4 e6 d3 c5 Nc3
e4 e6 d3 c5 Nc3 Nc6
e4 e6 d3 c5 Nc3 Nc6 Nf3
e4 e6 d3 c5 Nc3 Nc6 f4
e4 e6 d3 c5 Nc3 Nc6 g3
e4 e6 d3 c5 Nc3 a6
e4 e6 d3 c5 Nc3 d5
e4 e6 d3 c5 Nc3 d5 Bd2
e4 e6 d3 c5 Nc3 d5 Be2
e4 e6 d3 c5 Nc3 d5 exd5
e4 e6 d3 c5 Nc3 d5 g3
e4 e6 d3 c5 Nd2
e4 e6 d3 c5 Nd2 Nc6
e4 e6 d3 c5 Nd2 Nc6 Ngf3
e4 e6 d3 c5 Nd2 Nc6 g3
e4 e6 d3 c5 Nd2 d5
e4 e6 d3 c5 Nf3
e4 e6 d3 c5 Nf3 Nc6
e4 e6 d3 c5 Nf3 Nc6 Nbd2
e4 e6 d3 c5 Nf3 Nc6 c3
e4 e6 d3 c5 Nf3 Nc6 g3
e4 e6 d3 c5 Nf3 b6
e4 e6 d3 c5 Nf3 b6 Nbd2
e4 e6 d3 c5 Nf3 b6 g3
e4 e6 d3 c5 Nf3 d5
e4 e6 d3 c5 Nf3 d5 Nbd2
e4 e6 d3 c5 Nf3 d5 Qe2
e4 e6 d3 c5 Nf3 d6
e4 e6 d3 c5 Nf3 d6 c3
e4 e6 d3 c5 Nf3 d6 g3
e4 e6 d3 c5 f4
e4 e6 d3 c5 f4 Nc6
e4 e6 d3 c5 f4 Nc6 Nf3
e4 e6 d3 c5 f4 Nc6 c3
e4 e6 d3 c5 f4 Nc6 g3
e4 e6 d3 c5 f4 d5
e4 e6 d3 c5 f4 d5 Be2
e4 e6 d3 c5 f4 d5 Nd2
e4 e6 d3 c5 f4 d5 Nf3
e4 e6 d3 c5 f4 d5 Qe2
e4 e6 d3 c5 g3
e4 e6 d3 c5 g3 Nc6
e4 e6 d3 c5 g3 Nc6 Bg2
e4 e6 d3 c5 g3 Nc6 Nf3
e4 e6 d3 c5 g3 b6
e4 e6 d3 c5 g3 d5
e4 e6 d3 c5 g3 d5 Bg2
e4 e6 d3 c5 g3 d5 Nd2
e4 e6 d3 c5 g3 d5 Qe2
e4 e6 d3 c5 g3 d5 exd5
e4 e6 d3 c5 g3 g6
e4 e6 d3 d5
e4 e6 d3 d5 Nd2
e4 e6 d3 d5 Nd2 Nc6
e4 e6 d3 d5 Nd2 Nc6 Ngf3
e4 e6 d3 d5 Nd2 Nc6 c3
e4 e6 d3 d5 Nd2 Nc6 g3
e4 e6 d3 d5 Nd2 Nf6
e4 e6 d3 d5 Nd2 Nf6 Ngf3
e4 e6 d3 d5 Nd2 Nf6 e5
e4 e6 d3 d5 Nd2 Nf6 g3
e4 e6 d3 d5 Nd2 c5
e4 e6 d3 d5 Nd2 c5 Ngf3
e4 e6 d3 d5 Nd2 c5 g3
e4 e6 d3 d5 Qe2
e4 e6 d3 d5 Qe2 Be7
e4 e6 d3 d5 Qe2 Be7 Nd2
e4 e6 d3 d5 Qe2 Be7 Nf3
e4 e6 d3 d5 Qe2 Be7 e5
e4 e6 d3 d5 Qe2 Be7 f4
e4 e6 d3 d5 Qe2 Be7 g3
e4 e6 d3 d5 Qe2 Nc6
e4 e6 d3 d5 Qe2 Nc6 Nf3
e4 e6 d3 d5 Qe2 Nc6 c3
e4 e6 d3 d5 Qe2 Ne7
e4 e6 d3 d5 Qe2 Ne7 Nf3
e4 e6 d3 d5 Qe2 Ne7 g3
e4 e6 d3 d5 Qe2 Ne7 h4
e4 e6 d3 d5 Qe2 Nf6
e4 e6 d3 d5 Qe2 Nf6 Nf3
e4 e6 d3 d5 Qe2 Nf6 e5
e4 e6 d3 d5 Qe2 Nf6 g3
e4 e6 d3 d5 Qe2 dxe4
e4 e6 d3 d5 Qe2 dxe4 dxe4
e4 e6 d4
e4 e6 d4 d5
e4 e6 d4 d5 Nc3
e4 e6 d4 d5 Nc3 Bb4
e4 e6 d4 d5 Nc3 Bb4 Bd3
e4 e6 d4 d5 Nc3 Bb4 Ne2
e4 e6 d4 d5 Nc3 Bb4 a3
e4 e6 d4 d5 Nc3 Bb4 e5
e4 e6 d4 d5 Nc3 Bb4 exd5
e4 e6 d4 d5 Nc3 Nc6
e4 e6 d4 d5 Nc3 Nc6 Bb5
e4 e6 d4 d5 Nc3 Nc6 Be3
e4 e6 d4 d5 Nc3 Nc6 Nf3
e4 e6 d4 d5 Nc3 Nc6 e5
e4 e6 d4 d5 Nc3 Nc6 exd5
e4 e6 d4 d5 Nc3 Nf6
e4 e6 d4 d5 Nc3 Nf6 Bg5
e4 e6 d4 d5 Nc3 Nf6 e5
e4 e6 d4 d5 Nc3 Nf6 exd5
e4 e6 d4 d5 Nc3 dxe4
e4 e6 d4 d5 Nc3 dxe4 Nxe4
e4 e6 d4 d5 Nd2
e4 e6 d4 d5 Nd2 Be7
e4 e6 d4 d5 Nd2 Be7 Bd3
e4 e6 d4 d5 Nd2 Be7 Ngf3
e4 e6 d4 d5 Nd2 Be7 c3
e4 e6 d4 d5 Nd2 Be7 e5
e4 e6 d4 d5 Nd2 Nc6
e4 e6 d4 d5 Nd2 Nc6 Ngf3
e4 e6 d4 d5 Nd2 Nc6 c3
e4 e6 d4 d5 Nd2 Nf6
e4 e6 d4 d5 Nd2 Nf6 Bd3
e4 e6 d4 d5 Nd2 Nf6 e5
e4 e6 d4 d5 Nd2 c5
e4 e6 d4 d5 Nd2 c5 Ngf3
e4 e6 d4 d5 Nd2 c5 c3
e4 e6 d4 d5 Nd2 c5 exd5
e4 e6 d4 d5 Nd2 dxe4
e4 e6 d4 d5 Nd2 dxe4 Nxe4
e4 e6 d4 d5 e5
e4 e6 d4 d5 e5 b6
e4 e6 d4 d5 e5 b6 Bb5+
e4 e6 d4 d5 e5 b6 Nf3
e4 e6 d4 d5 e5 b6 Nh3
e4 e6 d4 d5 e5 b6 c3
e4 e6 d4 d5 e5 b6 f4
e4 e6 d4 d5 e5 c5
e4 e6 d4 d5 e5 c5 Nf3
e4 e6 d4 d5 e5 c5 c3
e4 e6 d4 d5 exd5
e4 e6 d4 d5 exd5 exd5
e4 e6 d4 d5 exd5 exd5 Bd3
e4 e6 d4 d5 exd5 exd5 Bf4
e4 e6 d4 d5 exd5 exd5 Nc3
e4 e6 d4 d5 exd5 exd5 Nf3
e4 e6 d4 d5 exd5 exd5 c4
`.split('\n');

const BOOK_POSITIONS = new Set(OPENING_POSITIONS);

/** True when the game so far is a known opening position. */
export function isBookMove(sanHistory: string[]): boolean {
  if (sanHistory.length === 0) return false;
  return BOOK_POSITIONS.has(sanHistory.join(' '));
}
