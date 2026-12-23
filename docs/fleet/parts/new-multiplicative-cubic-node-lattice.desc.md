## Multiplicative Cube // Node Lattice

- **Path:** `meta-ai/multiplicative-cubic-node-lattice.html`
- **What it is:** a sci-fi looking 3D mapping toy: a cube of lattice points inside glowing wire cubes, where you place glowing nodes on the points and join them with lines.
- **What it does:**
  - PLACE: click or tap in the 3D view; a node appears on the lattice point nearest to where you pointed (not on a point that already has one).
  - CONNECT: click one node (it turns pink, "SELECTED" shows), then another; a line joins them. Clicking the same node again lets go.
  - DELETE: click a node; it and its lines go.
  - A status line says what the pointer is on and what a click would do.
  - GRID RESOLUTION 3 to 8 (points per side), NODE SIZE, EXPANSION SPEED (of the three growing cubes).
  - Switches: EXPANDING CUBES, MULTIPLICATIVE CUBES (five wire cubes at 1, 1.5, 2.2, 3.2, 4.5 times), LATTICE POINTS, AUTO-CONNECT NODES (a new node is joined to nodes within 1.2 cells), GRID HELPER, AXES HELPER.
  - RANDOMIZE NODES adds 8 to 12 nodes on free points. CLEAR ALL removes every node and line.
  - TELEMETRY: NODES, LINES, PULSE (size of the biggest growing cube), CELL (distance between points), SCALE FACTORS.
- **On a phone:** the panel takes the top 40% of the screen and scrolls; the 3D view is under it. Tap to place, connect or delete; one finger turns the view; two fingers zoom and slide it.
- **On a desktop:** panel on the left (360 px). Click to place, connect or delete; left-drag or right-drag turns the view; wheel zooms; Shift + drag slides it. No keys.
- **What it saves:** nothing. A reload starts empty.
- **Needs from the internet:** nothing; React, Tailwind styles and three.js r171 are packed inside. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no (one line of instructions at the bottom of the panel).
