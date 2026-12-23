# Change log: meta-ai/18-wheeler-drop-highway.html

## 2026-12-23 (fleet pass)

All changes are in the app's own code on line 1399 (the game) and line 1402 (the screens).

- **What was broken:** nitro from the keyboard (W, Space or Up) could not be let go. One tap kept nitro on until the tank was empty, because the "key is held" check also looked at "nitro is on".
  **What I changed:** the NITRO button now sets its own "button is held" mark, and nitro runs only while a nitro key or the button is really held. A new run clears the mark.
- **What was broken:** on a phone, steering died after a nitro tap. Lifting any finger ended the steering drag, even with the steering finger still down. And if the NITRO finger went down first, a second finger could not steer (the game read the first finger).
  **What I changed:** the game now remembers which finger is steering. A touch on a button never steers. Only lifting the steering finger ends the drag. A cancelled touch ends it too.
- **What was broken:** the crash card's "TOP SPEED" was not the top speed. It was made up from the distance (distance × 18 + 85), so it could show 91 after a 136 MPH run, or more than the 138 limit on a long run.
  **What I changed:** the game now keeps the highest speed of the run and the card shows that.
- **What was broken:** the crash card always said "you clipped a Prius at 0 MPH", because it read the speed after the truck had already slowed to a stop.
  **What I changed:** the speed at the moment of the hit is kept and shown there.
