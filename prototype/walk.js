/* The prototype uses site-local inches, with positive Y toward the garden. */
(function (root) {
  const bounds = { left: -85, right: 120, inside: -112, garden: 146 };
  const radius = 7;
  const halfWall = 2;

  function makeWalk(doorWidth) {
    if (!Number.isFinite(doorWidth) || doorWidth <= radius * 2 || doorWidth > bounds.right - radius) {
      throw new Error("Invalid doorway width");
    }

    function allowed({ x, y }) {
      if (x < bounds.left + radius || x > bounds.right - radius ||
          y < bounds.inside + radius || y > bounds.garden - radius) return false;
      // The wall separates the two areas, with exactly one threshold opening.
      return Math.abs(y) > radius + halfWall || (x >= radius && x <= doorWidth - radius);
    }

    function move(point, dx, dy) {
      const parts = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 3));
      let { x, y } = point;
      for (let i = 0; i < parts; i++) {
        if (allowed({ x: x + dx / parts, y })) x += dx / parts;
        if (allowed({ x, y: y + dy / parts })) y += dy / parts;
      }
      return { x, y };
    }

    function zone({ y }) {
      if (y < -halfWall) return "Living room";
      if (y > halfWall) return "Garden";
      return "Threshold";
    }

    return { bounds, radius, move, zone, start: () => ({ x: doorWidth / 2, y: -54 }) };
  }

  if (typeof module === "object" && module.exports) module.exports = { makeWalk };
  else root.GardenWalk = { makeWalk };
})(globalThis);
