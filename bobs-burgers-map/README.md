# Ocean Avenue 3D Map

An unofficial, fan-made Three.js map of Seymour's Bay, the town of Bob's Burgers. The block around the restaurant
is modelled by hand from show stills, including the inside of the restaurant, its basement and the apartment upstairs.
The rest of the town is generated from a fan-drawn map of Seymour's Bay: every lot, its colour and its number, the
street grid, parks, beach, piers and Wonder Wharf.

- Views: walk, orbit, top-down (laid out like the town map), isometric, title card, fly-through tour
- Rendering: cartoon (cel shading with inked outlines), realistic, clay, line art, blueprint, wireframe, normals, plus night
- Inside Bob's: dining room, kitchen, restrooms, basement, the stairs and the apartment, as cutaways or on foot
- Go to: all 217 places named on the town map, with spellings checked against the Bob's Burgers fan wiki
- `index.html` is authored as a Claude Artifact fragment (no doctype or head). Serve the folder with any static server to run it locally.

## Source layout

- `js/town-data.js`: data extracted from the fan map (lots, ground classes, street warp, names). Generated, not hand-edited.
- `js/core.js`: geometry builder (merged vertex-coloured batches, facades, signs, doors, the sign atlas).
- `js/world-a.js` to `js/world-e.js`: the hand-built block, street furniture, world assembly and walking surface.
- `js/world-f.js`, `js/world-g.js`: the restaurant interior, basement and apartment.
- `js/world-h.js`, `js/world-i.js`: the generated town, its landmarks and Wonder Wharf.
- `js/world-j.js`, `js/world-k.js`: Wonder Wharf's rides, stalls and signs. The first holds what the series' own stills show (entrance, game tents, Fun House, the shark, carousel, Queezy Queen, Tickle Boat); the second what the film shows (Mole Hill, Sky Hammer, bandshell, food court, pier stalls) plus rides the fan wiki only names.
- `js/world-l.js`: the wiring and plumbing on and in Bob's building, placed from stills: the lightbox burger sign over the pavement, the service conduit, gas and electric meters in the side slots, alley poles and the gooseneck vent, the dining room's speaker, TV and outlet conduits, the basement's water heater flue, valves, soil stack and breaker panel.
- `js/world-m.js`: Wonder Wharf at walking height, from episode frames: the lane to the Funhouse with the Ring Toss and the welcome mural, the fortune teller's shingled shop with the giant clam, the Prizes arcade by the coaster, both food rows with their painted boards, the Novelties and Souvenirs kiosk, and the Scramble Pan's fried-egg cars. The frames fix the look and the neighbours; positions on the deck are an arrangement.
- `js/app-render.js`: renderer, shadows and the ink pass. `js/app-ui.js`: cameras, walking and controls.

## Sources and limits

The town layout, lot colours and the numbered legend come from a fan-made map, not from the show's producers. Streets
are widened to realistic widths, so proportions differ slightly from the drawing. Generic buildings are placeholders
with the right position, footprint, colour and name; only a few landmarks have their own models.
