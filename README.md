# Blackberry Haven Mapping Game

Measure something in the real world, add it to the map, and find it in the game. Start at the living-room door, step down the three wooden planks, and explore the garden along the wall.

## First playable scene

1. Start inside a small living-room area and approach the garden threshold, the red mark on the source sketch.
2. Step down three separate plank treads on concrete blocks.
3. Follow the wall past the planters and sit on the wrought-iron bench.
4. Walk back through the same doorway into the living room. The door is a passage in both directions, not a teleport or a one-way exit.

[The garden starter scene](data/garden.json) records the two measurements we already have: **35 inches** inside the threshold and **6.5 inches** down to the top of the first tread. The other heights, horizontal offsets, and exact planter and bench positions are still unknown.

## Measure → place → check

Take one measurement, place the object in the game, and see whether it feels right when you walk over to it. Keep real measurements, estimates, and game-only changes separate. The scene uses inches relative to the door, not GPS. Real maps, photos, street labels, and other identifying reference material stay out of this public repository.

## Try the doorway prototype

From the checkout, start the local preview with Node (no npm install needed):

```sh
node server.mjs
```

Open [the prototype](http://127.0.0.1:8000/prototype/). The preview only listens on this computer. Leave the terminal open while you play and press Ctrl+C to stop it. If the port is busy, try `PORT=8001 node server.mjs` and open the URL printed in the terminal. Use WASD, the arrows, or the
on-screen buttons. Start in the living room, walk up through the middle opening
into the garden, then turn back and return inside.

This first view is top-down. The room, garden extents, and plank positions are
illustrative, not measurements. It reads the recorded door width and first
drop from the starter scene; vertical movement, measured room geometry, and
interactable planters and bench belong to a later pass.

Run the walking tests with `node --test prototype/walk.test.cjs`.
