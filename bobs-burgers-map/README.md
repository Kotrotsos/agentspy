# Ocean Avenue 3D Map

An unofficial, fan-made Three.js map of the block around Bob's Burgers: the restaurant,
It's Your Funeral Home & Crematorium, the Store Next Door, Jimmy Pesto's Pizzeria and the
rest of Ocean Avenue down to Wonder Wharf. Layout and colours follow stills from the show;
the order of businesses along the street follows a fan-made town map, and the room sizes inside the restaurant follow a fan floor plan. Remaining filler buildings are invented.

- Views: walk, orbit, top-down, isometric, title card, fly-through tour
- Inside Bob's: the restaurant (dining room, grill and kitchen, restroom, storage), the basement with the walk-in, the stairs, and the apartment laid out after the floor plan drawn in the show. Walk in through the doors, or pick a floor to see it as a cutaway.
- Rendering: cartoon (cel shading with inked outlines), realistic, clay, line art, blueprint, wireframe, normals, plus night
- `index.html` is authored as a Claude Artifact fragment (no doctype or head). Serve the folder with any static server to run it locally.

Source layout: `js/core.js` is the geometry builder, `js/world-a..e.js` model the street, `js/world-f.js` and `js/world-g.js` the restaurant interior and the apartment, `js/app-render.js` is the renderer and ink pass, `js/app-ui.js` holds cameras and controls.
