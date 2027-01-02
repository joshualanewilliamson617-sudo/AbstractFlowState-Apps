# Animal photo pins: how they are built

- `species.py`: the list of animals, with each one's group, names, place on the globe and where it lives.
- `ocean.py`: the same list for the Ocean group.
- `birds.py`: the same list for the Birds group.
- `animals.json`: the animals that have a photo, with the photo's author, licence and page.
- `photos/`: the photos, 400 pixels on the long side.
- `CREDITS.md`: every photo's author and licence.
- `build.py`: puts the pins, the switch, the card and the photos into `Earth-Scope/index.html`. It can be run again and again.

To add or change an animal: put its photo in `photos/`, add it to `animals.json`, then run
`python docs/fleet/history/earth-scope/animal-photos/build.py` from the repo folder.

Four animals in `species.py` have no photo yet, so they are not in `animals.json`: polar bear, blue poison dart frog, goliath frog and ocean sunfish.
One animal in `ocean.py` has no photo yet: walrus.
Two birds in `birds.py` have no photo yet: keel-billed toucan and red-crowned crane.
