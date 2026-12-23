# Blackberry Haven Mapping Game

Measure something in the real world, add it to the map, and find it in the game. Start at the living-room door, step down the three wooden planks, and explore the garden along the wall.

## First playable scene

1. Spawn at the living-room-to-garden threshold, the red mark on the source sketch.
2. Step down three separate plank treads on concrete blocks.
3. Follow the wall past the planters and sit on the wrought-iron bench.

[The garden starter scene](data/garden.json) records the two measurements we already have: **35 inches** inside the threshold and **6.5 inches** down to the top of the first tread. The other heights, horizontal offsets, and exact planter and bench positions are still unknown.

## Measure → place → check

Take one measurement, place the object in the game, and see whether it feels right when you walk over to it. Keep real measurements, estimates, and game-only changes separate. The scene uses inches relative to the door, not GPS. Real maps, photos, street labels, and other identifying reference material stay out of this public repository.

Next milestone: build a small offline walking view that reads this scene file. Later, add field capture for buildings, trees, plants, and vehicles, and test homemade measuring tools against simple tape measurements.

This is a project starter. There is no playable build yet.
