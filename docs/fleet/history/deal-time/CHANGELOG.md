# Change log: deal-time.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** the camera scanner could sit forever on "Point the camera at the QR code" when the QR reader file had not loaded and the phone has no built-in reader. Nothing told the person.
  **What I changed:** line 1396 (`startScan`): if there is no reader at all, the camera is not started and the same line the photo path uses is shown ("The QR reader didn't load. Check your connection and try again, or paste the message instead.").
- **What was broken:** the camera could stay on if the scanner was closed and opened again while the phone was still asking for camera permission.
  **What I changed:** line 1401: the first request now also stops and leaves when its video box is no longer the one on screen.
- **What was broken:** Publish / Save draft did nothing after Duplicate or Edit on a listing that came from hand-made pasted shop data with no description or no promo code.
  **What I changed:** line 1182: a missing description or code is treated as empty (`(d.desc||'')`, `(d.code||'')`), the way `venue` already was.
- **What was broken:** a `#shop` address in Shopper view showed the business dashboard with no tab lit.
  **What I changed:** line 1583 (start) and line 758 (address change): `#shop` in Shopper view now opens Saved. Line 758 also does the same swap line 1582 already did at start (`#saved` in Business view opens My shop).

Leftover code (unused `action`, `plural`, `phone` icon, unused arguments, the Claude meta tag) was left as it is: no effect on the person using the app. The built-in sample shops and deals were not touched.

## Left for Lane

- Nothing a shop posts reaches any other phone; every "live" offer a new visitor sees is a sample. Lane decides: demo, or a real shared service (needs an online server).
- "N of 40 left" is not a real limit (drops on every copy, on one phone only, and the code still copies at 0). Lane decides how a limit should work.
