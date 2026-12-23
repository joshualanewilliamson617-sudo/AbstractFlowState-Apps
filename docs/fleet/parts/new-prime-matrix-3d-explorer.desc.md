## Prime Matrix 3D

- **Path:** `meta-ai/prime-matrix-3d-explorer.html`
- **What it is:** the first 64, 216, 512 or 1000 primes laid out as a cube of small number tiles that turns in 3D (CSS 3D, no canvas), with a flat layer view and a number finder.
- **What it does:**
  - 3D VIEWPORT: the cube turns slowly by itself. Drag to orbit, wheel or pinch to zoom, click or tap a tile to focus it (the camera glides to it and it glows). RESET VIEW recentres and clears the pick. A small line shows the live rotation.
  - CUBE SIZE: 4³=64, 6³=216, 8³=512, 10³=1000.
  - LAYER MATRIX: one flat layer of the cube at a time (L0, L1, …); a tile here focuses the same prime in 3D. Below it: TOTAL, LARGEST prime and DENSITY (count ÷ largest prime).
  - Number box and LOCATE IN 3D (or Enter): a prime in the cube is focused and its index, x y z and layer shown; a prime beyond the cube shows its index, where it would sit, the cube size it needs and an EXPAND button; any other whole number shows its prime factors and the nearest lower and higher primes (amber tiles) with FOCUS LOWER / FOCUS HIGHER buttons; anything else shows INVALID.
  - INSPECTOR: the result above, CUBE STATS, live 3D TRANSFORM numbers, and SHOW IN LAYER and RESET CAMERA (rotation, zoom and centre) buttons. With nothing picked it shows HOW IT WORKS, the coordinate rule and a colour legend.
- **On a phone:** the 3D view comes first; one finger orbits, two fingers zoom, a tap focuses. The page cannot be scrolled by a finger that starts on the 3D view.
- **On a desktop:** layer matrix on the left, 3D view on the right; mouse drag, wheel and click.
- **What it saves:** nothing.
- **Needs from the internet:** nothing. React and the styles are inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
