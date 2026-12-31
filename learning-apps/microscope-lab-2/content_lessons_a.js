/* Microscope Lab 2: lessons for units 1, 2, 4 and 6 */
window.ML_LESSONS=(window.ML_LESSONS||[]).concat([
 {
  "id": "u1-01",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "beginner",
  "title": "What a microscope does",
  "idea": "<p>A microscope lets you see things that are too small for your eyes alone. It does two separate jobs at once. It makes the object <b>look bigger</b>, which is called <b>magnification</b>. It also lets you <b>see finer detail</b>, which is called <b>resolution</b> (the smallest gap at which two points still look like two). A good microscope also does a third job, <b>contrast</b> (making a clear, colourless object stand out from its background).</p><p>Your eye has a hard limit. The closest distance at which a typical adult eye can focus comfortably is about 25 cm. This is called the <b>near point</b>. At that distance the smallest gap the eye can tell apart is about 0.07 to 0.1 mm, roughly the width of a fine hair. Two dots closer together than that blur into one dot.</p><p>Why is there a limit? The eye can only separate two points if their light lands on different light-sensing cells, called <b>cones</b>, at the back of the eye. In the sharpest spot (the <b>fovea</b>) cones sit about 2 to 3 µm apart, and the eye's small opening (the <b>pupil</b>) blurs every point a little. Together these limit the eye to an angle of about 1 <b>arcminute</b> (1/60 of a degree). At 25 cm, 1 arcminute covers about 0.07 mm.</p><p>Holding the object closer would make it look bigger, but the eye cannot focus closer than its near point. A lens solves this. It lets you put the object very close while still sending the eye light it can focus. The object then fills a much wider angle of your view, so its details spread over many more cones.</p><p>Bigger is not the goal by itself. A blurry photo made bigger is still blurry. What you really want is to resolve detail. Later lessons show that the quality of the lens, measured by a number called numerical aperture, decides how much true detail you can see, not the magnification number.</p><p>A little history: Antonie van Leeuwenhoek's single tiny lenses (1670s) reached about 270× and showed him bacteria, sperm cells and blood cells. Robert Hooke's book <i>Micrographia</i> (1665) used the word <b>cell</b> for the little boxes he saw in cork. Today's best light microscopes resolve about 0.2 µm, about 500 times finer than the naked eye.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><text x='10' y='18' font-size='13' fill='currentColor'>Naked eye at 25 cm</text><ellipse cx='28' cy='50' rx='14' ry='9' fill='none' stroke='currentColor'/><circle cx='34' cy='50' r='4' fill='currentColor'/><line x1='38' y1='50' x2='288' y2='46' stroke='currentColor'/><line x1='38' y1='50' x2='288' y2='54' stroke='currentColor'/><rect x='288' y='46' width='4' height='8' style='fill:var(--acc)'/><text x='60' y='76' font-size='12' fill='currentColor'>tiny angle: details under 0.1 mm merge</text><text x='10' y='108' font-size='13' fill='currentColor'>Through a microscope</text><ellipse cx='28' cy='148' rx='14' ry='9' fill='none' stroke='currentColor'/><circle cx='34' cy='148' r='4' fill='currentColor'/><ellipse cx='60' cy='148' rx='5' ry='20' style='fill:var(--soft)' stroke='currentColor'/><line x1='38' y1='148' x2='286' y2='118' stroke='currentColor'/><line x1='38' y1='148' x2='286' y2='178' stroke='currentColor'/><rect x='286' y='118' width='8' height='60' style='fill:var(--acc)'/><text x='50' y='196' font-size='12' fill='currentColor'>wide angle: detail reaches many cones</text></svg>",
   "caption": "The same tiny object seen by the eye alone (top) fills a very small angle. Through a microscope (bottom) it fills a wide angle, so its detail reaches many more light-sensing cells."
  },
  "example": "<p>A human hair is about 70 µm (0.07 mm) wide. To the naked eye at 25 cm it is only a thin line with no surface detail. At 100× total magnification it looks as wide as a 7 mm strip held at 25 cm, and you can see the overlapping flat scales (the <b>cuticle</b>) on its surface.</p><p>A red blood cell is about 7.5 µm across, roughly 13 times smaller than the eye's 0.1 mm limit. At 400× it appears 3 mm wide (7.5 µm × 400 = 3000 µm), easy to see, and you can make out its paler centre where the cell is thinner.</p>",
  "mistakes": [
   "A microscope just makes things bigger. In truth its most important job is resolution, showing detail that is really there. Enlarging a blur shows nothing new.",
   "With sharp eyesight you can see a single 0.01 mm cell. The best human eyes resolve about 0.07 mm at 25 cm, so a 10 µm cell is far below what anyone can see unaided.",
   "Holding something closer always shows more. Closer than the near point (about 25 cm for most adults, closer for children) the eye can no longer focus and the view blurs.",
   "Leeuwenhoek invented the microscope. Compound microscopes (two lenses) appeared in the Netherlands around 1600; Leeuwenhoek made the best single-lens microscopes of his time."
  ],
  "quiz": [
   {
    "q": "About how small a gap can the naked eye resolve at 25 cm?",
    "c": [
     "0.1 mm",
     "1 mm",
     "0.01 mm",
     "1 µm"
    ],
    "a": 0,
    "why": "The eye's limit of about 1 arcminute works out to about 0.07 to 0.1 mm at the 25 cm near point."
   },
   {
    "q": "Which job of a microscope lets you see two close points as two?",
    "c": [
     "Contrast",
     "Magnification",
     "Resolution",
     "Brightness"
    ],
    "a": 2,
    "why": "Resolution is the ability to separate close details. Magnification only changes how big the image looks."
   },
   {
    "q": "What is the near point?",
    "c": [
     "The place light enters the microscope",
     "The centre of a lens",
     "The brightest spot in the view",
     "The closest distance the eye can focus sharply, about 25 cm for adults"
    ],
    "a": 3,
    "why": "The near point is the closest comfortable focus distance; 25 cm is the standard value used in optics."
   },
   {
    "q": "A red blood cell 7.5 µm wide is seen at 400×. About how wide does it appear?",
    "c": [
     "0.3 mm",
     "30 mm",
     "7.5 mm",
     "3 mm"
    ],
    "a": 3,
    "why": "7.5 µm × 400 = 3000 µm, which is 3 mm."
   },
   {
    "q": "Why does a lens help the eye see small things?",
    "c": [
     "It makes the object physically bigger",
     "It removes the eye's need to focus",
     "It adds new light to the object",
     "It lets the object fill a wider angle while staying in focus"
    ],
    "a": 3,
    "why": "A lens lets the object sit very close to the eye while the eye still gets focusable light, so the object fills a wider angle."
   }
  ]
 },
 {
  "id": "u1-02",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "beginner",
  "title": "Light and lenses",
  "idea": "<p>Every microscope lens works by <b>refraction</b>, the bending of light when it passes from one clear material into another at an angle. Light slows down inside glass. The amount it slows is given by the <b>refractive index</b> (n), a number that says how many times slower light travels in the material than in empty space. Air is about 1.0003, water 1.33, ordinary lens glass about 1.52, and diamond 2.42.</p><p>The rule for the bend is <b>Snell's law</b>: n1 × sin(angle in) = n2 × sin(angle out), with angles measured from a line straight out of the surface. Going from air into glass, light bends toward that straight line; going out of glass into air, it bends away from it.</p><p>A <b>convex lens</b> (thicker in the middle than at the edges) bends light inward. Rays that arrive parallel to the lens's centre line (the <b>optical axis</b>) all meet at one spot called the <b>focal point</b>. The distance from the lens to that spot is the <b>focal length</b> (f). A strong lens has a short focal length: microscope objectives have focal lengths of only a few millimetres, sometimes under 2 mm. A <b>concave lens</b> (thinner in the middle) spreads light out instead.</p><p>Where the image forms is given by the <b>thin lens equation</b>: 1/f = 1/(object distance) + 1/(image distance). The image size compared with the object is image distance ÷ object distance.</p><p>There are two kinds of image. A <b>real image</b> forms where light rays actually meet; you could catch it on a sheet of paper, and it is upside down. It forms when the object is farther from the lens than the focal length. A <b>virtual image</b> forms when the object is closer than the focal length: the rays spread out and only seem to come from a point behind the lens. You cannot catch it on paper, it is the right way up, and it is what you see in a magnifying glass.</p><p>A microscope uses both. The objective lens makes a real, upside-down, enlarged image inside the tube. The eyepiece then works as a magnifying glass on that image and gives your eye a virtual image.</p><p>One catch: glass bends blue light a little more than red light. This spreading of colours is called <b>dispersion</b>, and in a simple lens it makes coloured fringes, a fault called <b>chromatic aberration</b>. Good objectives combine several glasses to cancel it.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><line x1='10' y1='100' x2='310' y2='100' stroke='currentColor' stroke-dasharray='4 4'/><text x='10' y='34' font-size='12' fill='currentColor'>parallel light</text><text x='134' y='32' font-size='12' fill='currentColor'>convex lens</text><ellipse cx='120' cy='100' rx='10' ry='62' style='fill:var(--soft)' stroke='currentColor'/><line x1='10' y1='60' x2='120' y2='60' stroke='currentColor'/><line x1='10' y1='80' x2='120' y2='80' stroke='currentColor'/><line x1='10' y1='120' x2='120' y2='120' stroke='currentColor'/><line x1='10' y1='140' x2='120' y2='140' stroke='currentColor'/><line x1='120' y1='60' x2='290' y2='128' stroke='currentColor'/><line x1='120' y1='80' x2='290' y2='114' stroke='currentColor'/><line x1='120' y1='120' x2='290' y2='86' stroke='currentColor'/><line x1='120' y1='140' x2='290' y2='72' stroke='currentColor'/><circle cx='220' cy='100' r='5' style='fill:var(--acc)'/><text x='214' y='86' font-size='13' fill='currentColor'>F</text><line x1='120' y1='176' x2='220' y2='176' stroke='currentColor'/><line x1='120' y1='170' x2='120' y2='182' stroke='currentColor'/><line x1='220' y1='170' x2='220' y2='182' stroke='currentColor'/><text x='132' y='194' font-size='12' fill='currentColor'>focal length f</text></svg>",
   "caption": "Parallel rays pass through a convex lens, bend inward and meet at the focal point F. The distance from lens to F is the focal length."
  },
  "example": "<p>Take a lens with focal length 25 mm. Put a tiny object 30 mm in front of it (just outside f). Then 1/image distance = 1/25 − 1/30 = 1/150, so a <b>real</b> image forms 150 mm behind the lens, upside down and 150 ÷ 30 = 5 times larger. This is how an objective works.</p><p>Now move the object to 20 mm (inside f). 1/image distance = 1/25 − 1/20 = −1/100. The minus sign means a <b>virtual</b> image 100 mm on the same side as the object, upright and 100 ÷ 20 = 5 times larger. This is how a magnifying glass or eyepiece works. As a rule of thumb, a magnifier's power is about 250 mm ÷ f, so a 25 mm lens is a 10× magnifier.</p>",
  "mistakes": [
   "Light bends because the glass is curved. It bends because light changes speed when it enters a new material at an angle; the curve just makes different parts of the beam bend by different amounts so they meet at a point.",
   "A real image is always the right way up. A real image from a single convex lens is upside down; the virtual image in a magnifier is the upright one.",
   "A bigger lens always magnifies more. Power comes from a short focal length (strong curvature), not from size; a big lens can be weak.",
   "All colours focus at the same spot. Blue bends more than red, so a simple lens focuses them at slightly different distances, giving coloured fringes (chromatic aberration)."
  ],
  "quiz": [
   {
    "q": "What is refraction?",
    "c": [
     "Light bouncing off a mirror",
     "Light being absorbed by glass",
     "Light bending as it passes at an angle into a material where its speed changes",
     "Light splitting into particles"
    ],
    "a": 2,
    "why": "Refraction is the bending caused by a change in light speed between materials, described by Snell's law."
   },
   {
    "q": "Parallel rays passing through a convex lens meet at the:",
    "c": [
     "optical axis",
     "near point",
     "focal point",
     "eyepiece"
    ],
    "a": 2,
    "why": "The focal point is where parallel incoming rays converge; its distance from the lens is the focal length."
   },
   {
    "q": "Which image can be caught on a sheet of paper?",
    "c": [
     "A real image",
     "A virtual image",
     "Both",
     "Neither"
    ],
    "a": 0,
    "why": "A real image is where rays actually meet, so it can be projected; a virtual image only appears to be there."
   },
   {
    "q": "About what power is a magnifier with a 50 mm focal length?",
    "c": [
     "50×",
     "2×",
     "10×",
     "5×"
    ],
    "a": 3,
    "why": "Magnifier power is about 250 mm ÷ f, and 250 ÷ 50 = 5×."
   },
   {
    "q": "Why do simple lenses show coloured fringes?",
    "c": [
     "The glass is dirty",
     "The lens is too thin",
     "Glass bends blue light more than red, so colours focus at different spots",
     "Light speeds up in glass"
    ],
    "a": 2,
    "why": "This is dispersion, and the fault it causes is chromatic aberration; good objectives mix glasses to correct it."
   }
  ]
 },
 {
  "id": "u1-03",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "beginner",
  "title": "Magnification",
  "idea": "<p><b>Magnification</b> is how many times wider the image looks than the real object. 10× (said ten times) means a 1 mm object looks 10 mm wide. It measures width, not area: at 10× the area looks 100 times larger.</p><p>A <b>compound microscope</b> magnifies in two stages, which is why it is called compound. First the <b>objective</b> (the lens near the specimen) makes a real, upside-down, enlarged image inside the tube, called the <b>intermediate image</b>. Then the <b>eyepiece</b> (the lens you look into, also called the ocular) acts like a magnifying glass on that image.</p><p><b>Total magnification = objective magnification × eyepiece magnification.</b> With a 10× eyepiece: 4× gives 40×, 10× gives 100×, 40× gives 400×, and 100× gives 1000×. Some microscopes have an extra lens in the head (for example 1.25× or 1.5×), which multiplies in as well.</p><p>Older microscopes use a fixed <b>tube length</b>: the objective is designed to form its image at a set distance, usually 160 mm (the old international standard). These lenses are marked 160 on the barrel.</p><p>Most modern research microscopes use <b>infinity optics</b> (marked ∞). The objective sends out parallel light that never focuses on its own. A second lens in the body, the <b>tube lens</b>, then forms the image. The objective's magnification is the tube lens focal length divided by the objective's focal length. Nikon and Leica use a 200 mm tube lens, Olympus (now Evident) 180 mm, Zeiss 165 mm. So a Nikon 40× objective has a focal length of 200 ÷ 40 = 5 mm.</p><p>Why infinity? The parallel light between objective and tube lens leaves room for filters, prisms and extra light paths without shifting focus or changing magnification. The downside: objectives from different brands are not freely interchangeable, because each assumes its own tube lens.</p><p>A camera on a microscope has its own magnification: objective × camera adapter (for example 0.5× or 1×). The size the image appears on a screen depends on the screen, so for photos a <b>scale bar</b> (a line of known length drawn on the image) is the only honest measure of size.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><line x1='5' y1='100' x2='315' y2='100' stroke='currentColor' stroke-dasharray='4 4'/><line x1='20' y1='100' x2='20' y2='88' stroke='currentColor' stroke-width='3'/><text x='4' y='78' font-size='12' fill='currentColor'>object</text><ellipse cx='60' cy='100' rx='6' ry='26' style='fill:var(--soft)' stroke='currentColor'/><text x='34' y='144' font-size='12' fill='currentColor'>objective</text><line x1='20' y1='88' x2='60' y2='88' stroke='currentColor'/><line x1='60' y1='88' x2='170' y2='130' stroke='currentColor'/><line x1='20' y1='88' x2='170' y2='130' stroke='currentColor'/><line x1='170' y1='100' x2='170' y2='130' style='stroke:var(--acc)' stroke-width='4'/><text x='118' y='158' font-size='12' fill='currentColor'>real image, upside down</text><ellipse cx='220' cy='100' rx='7' ry='32' style='fill:var(--soft)' stroke='currentColor'/><text x='196' y='58' font-size='12' fill='currentColor'>eyepiece</text><line x1='170' y1='130' x2='220' y2='120' stroke='currentColor'/><line x1='170' y1='130' x2='220' y2='86' stroke='currentColor'/><line x1='220' y1='120' x2='290' y2='106' stroke='currentColor'/><line x1='220' y1='86' x2='290' y2='96' stroke='currentColor'/><ellipse cx='295' cy='101' rx='12' ry='8' fill='none' stroke='currentColor'/><text x='284' y='84' font-size='12' fill='currentColor'>eye</text><text x='60' y='188' font-size='13' fill='currentColor'>40× objective × 10× eyepiece = 400×</text></svg>",
   "caption": "Two-stage magnification. The objective makes an enlarged, upside-down real image in the tube; the eyepiece magnifies that image again for the eye."
  },
  "example": "<p>A red blood cell is 7.5 µm across. A 40× objective makes its intermediate image 7.5 × 40 = 300 µm (0.3 mm) wide inside the tube. The 10× eyepiece then makes that look like 3 mm at 25 cm: a total of 400×.</p><p>Swap to a 15× eyepiece and the total becomes 600×, so the cell looks 4.5 mm wide, but it shows no extra detail, because the objective already set the detail in the intermediate image. A 60× objective on a Zeiss stand (165 mm tube lens) has a focal length of 165 ÷ 60 = 2.75 mm.</p>",
  "mistakes": [
   "400× means the area is 400 times bigger. Magnification is a width ratio; at 400× the area appears 160,000 times bigger.",
   "A higher eyepiece shows more detail. The eyepiece only enlarges what the objective already resolved; detail is set by the objective.",
   "Any objective fits any microscope. Infinity objectives assume a particular tube lens (165, 180 or 200 mm), and 160 mm objectives need a 160 mm tube; mixing them changes magnification and image quality.",
   "The number on a computer screen is the true magnification. Screen size changes the apparent size; use a scale bar instead."
  ],
  "quiz": [
   {
    "q": "A 40× objective with a 10× eyepiece gives:",
    "c": [
     "50×",
     "400×",
     "4000×",
     "30×"
    ],
    "a": 1,
    "why": "Total magnification is objective × eyepiece: 40 × 10 = 400×."
   },
   {
    "q": "In infinity optics, which part actually forms the image in the tube?",
    "c": [
     "The condenser",
     "The tube lens",
     "The eyepiece",
     "The stage"
    ],
    "a": 1,
    "why": "An infinity objective sends parallel light; the tube lens focuses it into the intermediate image."
   },
   {
    "q": "A Nikon 20× infinity objective (200 mm tube lens) has a focal length of:",
    "c": [
     "10 mm",
     "20 mm",
     "4 mm",
     "200 mm"
    ],
    "a": 0,
    "why": "Magnification = tube lens focal length ÷ objective focal length, so f = 200 ÷ 20 = 10 mm."
   },
   {
    "q": "What does 160 on an older objective barrel mean?",
    "c": [
     "It has 160 lens elements",
     "It magnifies 160×",
     "It is designed for a 160 mm tube length",
     "It needs 160 V"
    ],
    "a": 2,
    "why": "160 is the mechanical tube length in millimetres that the objective was designed for."
   },
   {
    "q": "Why is a scale bar better than a magnification number on a photo?",
    "c": [
     "Magnification on a screen depends on the screen size, but a scale bar stays true",
     "It is prettier",
     "Scale bars add resolution",
     "Cameras cannot magnify"
    ],
    "a": 0,
    "why": "Printing or displaying an image at a different size changes its apparent magnification, but the scale bar scales with the image."
   }
  ]
 },
 {
  "id": "u1-04",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "beginner",
  "title": "Resolution: why detail beats size",
  "idea": "<p><b>Resolution</b> (also called resolving power) is the smallest distance between two points at which they still look like two separate points. It is a distance, so a smaller number is better: a lens that resolves 0.25 µm shows finer detail than one that resolves 1 µm.</p><p>Every lens turns a perfect point into a small blurred spot. When two points are far apart, their spots sit apart and you see two. As they move closer, the spots overlap, and at some distance they merge into one blob. That distance is the resolution limit.</p><p><b>Resolution beats magnification.</b> Magnification makes the image bigger; resolution decides whether there is any fine detail in it to make bigger. Enlarging an unresolved blob only gives you a bigger blob.</p><p>Making an image bigger without adding detail is called <b>empty magnification</b>. A practical rule: the useful total magnification is about 500 to 1000 times the objective's numerical aperture (NA, a number for how wide a cone of light the lens collects, explained in the next lesson). Above about 1000 × NA you gain size but no detail. For a 40× objective with NA 0.65 that means about 325× to 650× total; for a 100× oil lens with NA 1.25, up to about 1250×.</p><p>Resolution in a light microscope depends on two things: the <b>wavelength</b> of the light (shorter wavelength, finer detail) and the <b>numerical aperture</b> (wider cone, finer detail). A common formula is d = 0.61 × λ ÷ NA, where λ (lambda) is the wavelength.</p><p>Resolution is not the only thing that decides what you see. Detail must also have enough <b>contrast</b> to stand out, the lens must be free of faults (aberrations), and a camera must have small enough pixels to record it. A detail that is resolved but too faint is still invisible.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><circle cx='38' cy='38' r='9' style='fill:var(--acc)' opacity='0.8'/><circle cx='72' cy='38' r='9' style='fill:var(--acc)' opacity='0.8'/><circle cx='151' cy='38' r='11' style='fill:var(--acc)' opacity='0.6'/><circle cx='170' cy='38' r='11' style='fill:var(--acc)' opacity='0.6'/><circle cx='261' cy='38' r='12' style='fill:var(--acc)' opacity='0.6'/><circle cx='269' cy='38' r='12' style='fill:var(--acc)' opacity='0.6'/><line x1='10' y1='150' x2='310' y2='150' stroke='currentColor' opacity='0.4'/><path d='M10 150 C25 150 28 70 38 70 C48 70 48 150 55 150 C62 150 62 70 72 70 C82 70 85 150 100 150' fill='none' stroke='currentColor' stroke-width='2'/><path d='M115 150 C130 150 138 75 150 75 C157 75 157 102 160 102 C163 102 164 75 171 75 C183 75 190 150 205 150' fill='none' stroke='currentColor' stroke-width='2'/><path d='M220 150 C240 150 252 70 265 70 C278 70 290 150 310 150' fill='none' stroke='currentColor' stroke-width='2'/><text x='55' y='172' font-size='12' fill='currentColor' text-anchor='middle'>resolved</text><text x='160' y='172' font-size='12' fill='currentColor' text-anchor='middle'>just resolved</text><text x='265' y='172' font-size='12' fill='currentColor' text-anchor='middle'>not resolved</text><text x='160' y='190' font-size='12' fill='currentColor' text-anchor='middle'>(Rayleigh limit)</text></svg>",
   "caption": "Two points and their brightness profiles. Far apart they are clearly two. At the Rayleigh limit a small dip between them is just visible. Closer still they merge into one blob."
  },
  "example": "<p>Two fine lines lie 0.3 µm apart. Under a 40× objective with NA 0.65 in green light (550 nm), d = 0.61 × 0.55 ÷ 0.65 ≈ 0.52 µm, so the lines merge into one. Under a 100× oil objective with NA 1.40, d = 0.61 × 0.55 ÷ 1.40 ≈ 0.24 µm, so they appear as two.</p><p>Microscope makers once tested lenses with diatoms (glassy algae with rows of tiny holes). The diatom <i>Amphipleura pellucida</i> has rows about 0.25 µm apart; only a high-NA oil objective with good lighting, often blue or slanted light, can show them.</p>",
  "mistakes": [
   "More magnification always shows more. Past about 1000 × NA, magnification is empty: bigger but no new detail.",
   "Resolution is measured in × like magnification. Resolution is a distance (µm or nm), and smaller is better.",
   "If two things are resolved, you will see them. They also need enough contrast; clear, unstained detail can be resolved yet invisible.",
   "A 15× eyepiece improves resolution. Resolution is set by the objective's NA and the wavelength; the eyepiece cannot add detail."
  ],
  "quiz": [
   {
    "q": "Resolution is best described as:",
    "c": [
     "the smallest gap at which two points still look separate",
     "how big the image looks",
     "how bright the image is",
     "the distance from lens to slide"
    ],
    "a": 0,
    "why": "Resolution is a distance: the closest two points can be and still be seen as two."
   },
   {
    "q": "What is empty magnification?",
    "c": [
     "Enlarging beyond the point where new detail appears",
     "Magnification with no specimen",
     "Magnification below 10×",
     "Using a camera instead of eyes"
    ],
    "a": 0,
    "why": "Empty magnification makes the image bigger without revealing more detail, roughly beyond 1000 × NA."
   },
   {
    "q": "For an objective with NA 0.65, the useful total magnification is roughly:",
    "c": [
     "1000× to 2000×",
     "325× to 650×",
     "65× to 130×",
     "Any value you like"
    ],
    "a": 1,
    "why": "Using 500 to 1000 × NA gives 325× to 650×."
   },
   {
    "q": "Which change gives finer resolution?",
    "c": [
     "Longer wavelength",
     "Smaller NA",
     "Higher eyepiece power",
     "Shorter wavelength"
    ],
    "a": 3,
    "why": "d = 0.61 × λ ÷ NA, so shorter wavelengths (and larger NA) give a smaller, better d."
   },
   {
    "q": "In green light (550 nm), what is the Rayleigh resolution of a 40×/0.65 objective?",
    "c": [
     "0.05 µm",
     "about 0.52 µm",
     "5 µm",
     "about 0.24 µm"
    ],
    "a": 1,
    "why": "0.61 × 0.55 ÷ 0.65 ≈ 0.52 µm."
   }
  ]
 },
 {
  "id": "u1-05",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Numerical aperture",
  "idea": "<p><b>Numerical aperture (NA)</b> is a number that says how wide a cone of light a lens can collect from a point on the specimen. The wider the cone, the more detail and the more light the lens gathers. It is the single most important number on an objective.</p><p>The formula is <b>NA = n × sin(α)</b>. Here n is the refractive index of whatever fills the gap between the lens and the slide (air 1.00, water 1.33, immersion oil about 1.515), and α (alpha) is the <b>half-angle</b>: the angle from the centre line to the edge of the light cone.</p><p>In air n = 1, and sin(α) can never reach 1 in practice, so dry objectives top out at about NA 0.95 (a half-angle of about 72°). Typical values: 4× about 0.10 (half-angle 5.7°), 10× about 0.25 (14.5°), 40× about 0.65 (40.5°), and 100× oil 1.25 to 1.40. The best oil lenses reach 1.45 to 1.49, and water-immersion lenses reach about 1.2 to 1.27.</p><p><b>Why oil helps.</b> Light leaving the glass slide and coverslip into air bends sharply away from the centre line. Rays steeper than about 41° cannot leave the glass at all: they reflect back inside, an effect called <b>total internal reflection</b>. Those steep rays carry the finest detail. Immersion oil has almost the same refractive index as glass (1.515 versus 1.52), so light passes straight from the coverslip into the oil and into the lens without bending, and the steep rays are kept.</p><p>NA controls three things. <b>Resolution</b>: d = 0.61 × λ ÷ NA, so doubling NA halves the smallest resolvable gap. <b>Brightness</b>: collected light rises with NA squared. <b>Depth of field</b>: higher NA gives a thinner in-focus slice.</p><p>The <b>condenser</b> (the lens under the stage that shines light on the specimen) has an NA too. For full resolution, the condenser's light cone should fill most of the objective's cone. A 1.40 oil objective reaches its full resolution only if the condenser is also oiled to the slide; a dry condenser cannot give more than about 0.95.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><rect x='45' y='20' width='50' height='50' fill='none' stroke='currentColor'/><polygon points='55,72 85,72 70,160' style='fill:var(--acc)' opacity='0.35'/><line x1='55' y1='72' x2='70' y2='160' stroke='currentColor'/><line x1='85' y1='72' x2='70' y2='160' stroke='currentColor'/><rect x='15' y='160' width='115' height='6' style='fill:var(--soft)' stroke='currentColor'/><rect x='205' y='20' width='60' height='90' fill='none' stroke='currentColor'/><polygon points='212,110 258,110 248,130 222,130' fill='none' stroke='currentColor'/><ellipse cx='235' cy='145' rx='34' ry='15' style='fill:var(--soft)' opacity='0.8'/><polygon points='210,130 260,130 235,160' style='fill:var(--acc)' opacity='0.35'/><line x1='210' y1='130' x2='235' y2='160' stroke='currentColor'/><line x1='260' y1='130' x2='235' y2='160' stroke='currentColor'/><rect x='175' y='160' width='130' height='6' style='fill:var(--soft)' stroke='currentColor'/><text x='274' y='146' font-size='12' fill='currentColor'>oil</text><g font-size='12' fill='currentColor' text-anchor='middle'><text x='72' y='182'>10×, NA 0.25</text><text x='72' y='197'>narrow cone</text><text x='240' y='182'>100× oil, NA 1.40</text><text x='240' y='197'>wide cone</text></g></svg>",
   "caption": "A low-NA objective (left) collects a narrow cone of light. A high-NA oil objective (right) sits close to the slide, with oil filling the gap, and collects a much wider cone."
  },
  "example": "<p>Resolution in green light (550 nm) for common objectives, using d = 0.61 × λ ÷ NA:</p><ul><li>4× / 0.10: 3.4 µm</li><li>10× / 0.25: 1.3 µm</li><li>40× / 0.65: 0.52 µm</li><li>100× oil / 1.25: 0.27 µm</li><li>100× oil / 1.40: 0.24 µm</li></ul><p>A 100× / 1.40 lens collects a cone whose half-angle in oil is about 67.5° (sin α = 1.40 ÷ 1.515 = 0.92). If you forget the oil, rays beyond about 41° are trapped in the coverslip, and the lens behaves like a poor dry lens: dim, hazy and far below its rated resolution.</p>",
  "mistakes": [
   "A 100× objective always resolves better than a 60×. Resolution follows NA, not magnification; a 60×/1.40 oil objective resolves finer detail than a 100×/1.25.",
   "Any oil will do. Immersion oil is made to match glass (n about 1.515); cooking oil or water has a different index and spoils the image.",
   "A dry lens can reach NA 1.0. In air sin α would have to be 1 (a 90° half-angle), which is impossible, so dry lenses stop near 0.95.",
   "The condenser does not matter for resolution. If the condenser lights only a narrow cone, the full NA of the objective is not used."
  ],
  "quiz": [
   {
    "q": "NA equals:",
    "c": [
     "magnification ÷ focal length",
     "n × sin(half-angle)",
     "wavelength × 0.61",
     "eyepiece × objective"
    ],
    "a": 1,
    "why": "Numerical aperture is the refractive index of the medium times the sine of the half-angle of the light cone."
   },
   {
    "q": "Why can't a dry objective reach NA 1.0?",
    "c": [
     "Air absorbs light",
     "Glass cannot be curved enough",
     "sin(α) would need to be 1, meaning a 90° half-angle",
     "It would be too bright"
    ],
    "a": 2,
    "why": "With n = 1 in air, NA = sin α, which can only approach 1; about 0.95 is the practical maximum."
   },
   {
    "q": "Immersion oil works mainly because:",
    "c": [
     "it cleans the lens",
     "it is sticky",
     "it adds magnification",
     "its refractive index matches glass, so steep rays are not lost"
    ],
    "a": 3,
    "why": "Matching glass stops the steep, detail-carrying rays from bending away or being totally internally reflected."
   },
   {
    "q": "Which objective resolves the finest detail?",
    "c": [
     "100× / 1.25",
     "40× / 0.65",
     "60× / 1.40",
     "100× / 0.90 dry"
    ],
    "a": 2,
    "why": "The highest NA (1.40) gives the smallest d = 0.61λ/NA, whatever the magnification."
   },
   {
    "q": "Roughly how much brighter is a lens with twice the NA, with everything else equal?",
    "c": [
     "Same",
     "4 times",
     "2 times",
     "8 times"
    ],
    "a": 1,
    "why": "Collected light rises with NA squared, so doubling NA gives about 4 times the light."
   }
  ]
 },
 {
  "id": "u1-06",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "The diffraction limit",
  "idea": "<p>Light is a wave. When a wave passes through an opening, it spreads out a little at the edges. This spreading is called <b>diffraction</b>. Every lens is a round opening, so even a perfect lens cannot focus a point of light into a perfect point.</p><p>Instead, the image of a point is a small bright spot surrounded by faint rings. This pattern is called the <b>Airy disk</b>, after the astronomer George Airy, who described it in 1835. About 84% of the light lands in the central spot. The radius from the centre to the first dark ring is r = 0.61 × λ ÷ NA.</p><p><b>Rayleigh criterion</b> (Lord Rayleigh, late 1800s): two points can just be told apart when the centre of one Airy disk sits on the first dark ring of the other. That gives <b>d = 0.61 × λ ÷ NA</b>. Between the two peaks there is then a dip of about 26% in brightness.</p><p><b>Abbe limit</b>: Ernst Abbe, working with Carl Zeiss, showed in 1873 that a lens can only reproduce a fine pattern if it catches at least some of the light the pattern diffracts. With the condenser lighting a cone as wide as the objective's, this gives <b>d = λ ÷ (2 × NA)</b>. The two formulas describe slightly different tests and give similar answers.</p><p>With green light (550 nm) and the best oil objective (NA 1.40): Abbe gives 550 ÷ 2.8 ≈ 196 nm; Rayleigh gives 0.61 × 550 ÷ 1.40 ≈ 240 nm. This is why people say a light microscope cannot resolve below about <b>200 nm (0.2 µm)</b>. Resolution along the depth direction (up and down) is worse, about 500 to 800 nm.</p><p>Ways past the limit (previewed here, covered later):</p><ul><li><b>Super-resolution fluorescence</b>: methods that switch glowing labels on and off so their positions can be found one at a time or in tiny regions. The 2014 Nobel Prize in Chemistry went to Eric Betzig, Stefan Hell and W. E. Moerner for this. Structured illumination (SIM) reaches about 100 to 120 nm, STED about 20 to 50 nm, single-molecule methods (PALM, STORM) about 10 to 30 nm, and MINFLUX a few nanometres.</li><li><b>Expansion microscopy</b>: swelling the sample in a gel about 4 times or more so small things become big enough to resolve.</li><li><b>Electrons</b>: their wavelength is about 100,000 times shorter than visible light, so electron microscopes are limited by lens faults instead, and can show atoms.</li></ul>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><circle cx='75' cy='95' r='46' fill='none' style='stroke:var(--acc)' stroke-width='3' opacity='0.3'/><circle cx='75' cy='95' r='33' fill='none' style='stroke:var(--acc)' stroke-width='5' opacity='0.55'/><circle cx='75' cy='95' r='18' style='fill:var(--acc)'/><text x='75' y='166' font-size='12' fill='currentColor' text-anchor='middle'>Airy disk</text><text x='75' y='182' font-size='12' fill='currentColor' text-anchor='middle'>(image of one point)</text><line x1='150' y1='160' x2='310' y2='160' stroke='currentColor' opacity='0.4'/><path d='M150 160 L170 160 C178 160 185 148 192 148 C198 148 200 160 205 160 C215 160 220 40 230 40 C240 40 245 160 255 160 C260 160 262 148 268 148 C275 148 282 160 290 160 L310 160' fill='none' stroke='currentColor' stroke-width='2'/><line x1='230' y1='172' x2='255' y2='172' stroke='currentColor'/><line x1='230' y1='166' x2='230' y2='178' stroke='currentColor'/><line x1='255' y1='166' x2='255' y2='178' stroke='currentColor'/><text x='230' y='194' font-size='12' fill='currentColor' text-anchor='middle'>r = 0.61 λ ÷ NA</text><text x='230' y='30' font-size='12' fill='currentColor' text-anchor='middle'>brightness across</text></svg>",
   "caption": "A point of light imaged through a lens becomes an Airy disk: a bright centre with faint rings. The graph shows brightness across it; the first dark ring is at r = 0.61 λ ÷ NA."
  },
  "example": "<p>Compare blue (450 nm) and red (650 nm) light through a 100× / 1.40 oil objective using Rayleigh: blue gives 0.61 × 450 ÷ 1.40 ≈ 196 nm; red gives 0.61 × 650 ÷ 1.40 ≈ 283 nm. Blue light resolves about 30% finer detail.</p><p>A single virus particle 100 nm wide, labelled with a glowing dye, still shows up in a fluorescence microscope, but as an Airy spot about 250 nm wide. You can tell that something is there and find its centre very precisely, but you cannot see its shape. Single-molecule super-resolution uses exactly this trick: find the centre of each spot, one molecule at a time, to about 10 to 20 nm.</p>",
  "mistakes": [
   "Better lens makers will one day beat 200 nm with ordinary light. The limit comes from the wave nature of light itself, not poor manufacturing; only special tricks (super-resolution, shorter wavelengths, electrons) get past it.",
   "Abbe's and Rayleigh's formulas contradict each other. They use different criteria for being resolved; both say the limit is about half the wavelength divided by NA.",
   "If you can see a glowing dot, you have resolved the object. Detecting a dot is not resolving it; a 20 nm object can produce a visible 250 nm spot.",
   "The diffraction limit is the same in all directions. Depth (up-down) resolution is usually 2 to 3 times worse than side-to-side resolution."
  ],
  "quiz": [
   {
    "q": "What is the Airy disk?",
    "c": [
     "The bright central spot and rings that form the image of a point",
     "A dirty spot on the lens",
     "A type of slide",
     "The opening in the stage"
    ],
    "a": 0,
    "why": "Because of diffraction, a point is imaged as a bright spot with faint rings, named after George Airy."
   },
   {
    "q": "The Rayleigh resolution formula is:",
    "c": [
     "d = λ × NA",
     "d = 0.61 × λ ÷ NA",
     "d = NA ÷ λ",
     "d = 2 × λ × NA"
    ],
    "a": 1,
    "why": "Two points are just resolved when one centre lies on the other's first dark ring, at 0.61 λ ÷ NA."
   },
   {
    "q": "Using Abbe's formula, what is the limit for 550 nm light and NA 1.40?",
    "c": [
     "about 1 µm",
     "about 550 nm",
     "about 20 nm",
     "about 196 nm"
    ],
    "a": 3,
    "why": "λ ÷ (2 × NA) = 550 ÷ 2.8 ≈ 196 nm."
   },
   {
    "q": "Which won the 2014 Nobel Prize in Chemistry?",
    "c": [
     "Phase contrast",
     "The electron microscope",
     "The scanning tunnelling microscope",
     "Super-resolved fluorescence microscopy"
    ],
    "a": 3,
    "why": "Betzig, Hell and Moerner won for super-resolved fluorescence microscopy."
   },
   {
    "q": "Why can electron microscopes see far smaller things?",
    "c": [
     "They use brighter light",
     "They magnify more",
     "They use bigger lenses",
     "Electrons have a wavelength about 100,000 times shorter than visible light"
    ],
    "a": 3,
    "why": "Shorter wavelength means a much smaller diffraction limit; electron microscopes are limited by lens faults and sample damage instead."
   }
  ]
 },
 {
  "id": "u1-07",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Focus and working distance",
  "idea": "<p><b>Focusing</b> means moving the specimen (or the objective) until the specimen sits exactly in the objective's <b>focal plane</b>, the flat layer of space that the lens images sharply. Turning the focus knob moves the stage up or down to do this.</p><p><b>Working distance (WD)</b> is the gap between the front of the objective and the top of the coverslip when the specimen is in focus. It shrinks quickly as magnification and NA rise. Typical values: 4× / 0.10 about 17 to 30 mm; 10× / 0.25 about 6 to 10 mm; 40× / 0.65 about 0.5 to 0.7 mm; 100× / 1.25 oil about 0.1 to 0.2 mm, thinner than a sheet of paper.</p><p>Why does the 100× nearly touch the slide? Two reasons. First, high magnification needs a very short focal length: 200 mm ÷ 100 = 2 mm for a Nikon 100×. Second, high NA needs a very wide cone of light, and a lens can only catch a wide cone from a point if it sits close to that point. A lens 0.15 mm away that collects a 67° half-angle needs a front element only about 1 mm across.</p><p><b>Parfocal</b> means all the objectives on a microscope are built so that when one is in focus, the others are nearly in focus too when you turn the nosepiece. Makers do this by giving every objective the same <b>parfocal distance</b>, the length from its mounting shoulder to the specimen: 45 mm for most Olympus, Zeiss and Leica lenses, 60 mm for Nikon's modern CFI60 lenses. So after focusing at 10×, you switch to 40× and need only a small touch of fine focus.</p><p><b>Parcentred</b> means each objective is also lined up to look at the same centre spot, so an object in the middle at 10× stays near the middle at 40×.</p><p>High-power objectives (40× and 100×) have a <b>spring-loaded front</b>: the tip can push back into the barrel by a millimetre or two if it touches the slide, which protects both. Special <b>long working distance (LWD)</b> objectives give more room, for example for thick culture dishes, but have lower NA.</p><p>Remember the coverslip. A standard number 1.5 coverslip is 0.16 to 0.19 mm thick (0.17 mm nominal). Working distance is measured from its top surface, so a thick coverslip or a slide upside down can make a 100× lens impossible to focus.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><rect x='25' y='20' width='45' height='60' fill='none' stroke='currentColor'/><polygon points='30,80 65,80 58,92 37,92' fill='none' stroke='currentColor'/><rect x='130' y='20' width='45' height='90' fill='none' stroke='currentColor'/><polygon points='133,110 172,110 162,140 143,140' fill='none' stroke='currentColor'/><rect x='235' y='20' width='45' height='96' fill='none' stroke='currentColor'/><polygon points='238,116 277,116 266,146 249,146' fill='none' stroke='currentColor'/><ellipse cx='257.5' cy='148' rx='14' ry='3' style='fill:var(--acc)' opacity='0.7'/><rect x='10' y='150' width='300' height='8' style='fill:var(--soft)' stroke='currentColor'/><line x1='47' y1='96' x2='47' y2='148' style='stroke:var(--acc)' stroke-width='2'/><line x1='152' y1='142' x2='152' y2='148' style='stroke:var(--acc)' stroke-width='2'/><text x='47' y='176' font-size='12' fill='currentColor' text-anchor='middle'>4×</text><text x='152' y='176' font-size='12' fill='currentColor' text-anchor='middle'>40×</text><text x='257' y='176' font-size='12' fill='currentColor' text-anchor='middle'>100× oil</text><text x='47' y='194' font-size='12' fill='currentColor' text-anchor='middle'>WD about 20 mm</text><text x='152' y='194' font-size='12' fill='currentColor' text-anchor='middle'>about 0.6 mm</text><text x='257' y='194' font-size='12' fill='currentColor' text-anchor='middle'>about 0.15 mm</text></svg>",
   "caption": "Working distance shrinks as power rises. The 4× sits far above the slide, the 40× close, and the 100× oil lens almost touches it through a drop of oil. (Not to scale.)"
  },
  "example": "<p>On a typical teaching microscope you focus a stained onion slide at 10× (working distance about 7 mm). Turning the nosepiece to 40× leaves only about 0.6 mm of space, but because the lenses are parfocal the image is already nearly sharp; a quarter turn of the fine focus finishes it.</p><p>If someone loads the slide upside down, the 1 mm thick glass slide sits between lens and specimen. The 40× cannot reach focus inside its 0.6 mm working distance, and cranking the coarse knob upward will push the objective into the glass. That is a common cause of cracked slides and scratched front lenses.</p>",
  "mistakes": [
   "Higher power lenses focus farther away. They focus much closer; a 100× works about 0.1 to 0.2 mm from the coverslip.",
   "Parfocal means no refocusing ever. It means nearly in focus; a small fine-focus adjustment is normal.",
   "The spring-loaded tip means crashing is harmless. The spring only gives a millimetre or two; forcing further still breaks slides and can damage the lens.",
   "Any coverslip thickness works. Most high-NA dry objectives are designed for 0.17 mm; thicker or thinner glass blurs the image by spherical aberration (light from the edge and centre of the lens focusing at different depths)."
  ],
  "quiz": [
   {
    "q": "Working distance is the gap between:",
    "c": [
     "the eyepiece and the eye",
     "the condenser and the stage",
     "the front of the objective and the top of the coverslip in focus",
     "the two eyepieces"
    ],
    "a": 2,
    "why": "Working distance is the clearance between the objective's front and the coverslip when the specimen is in focus."
   },
   {
    "q": "About how large is the working distance of a typical 100× oil objective?",
    "c": [
     "10 mm",
     "2 mm",
     "0.1 to 0.2 mm",
     "30 mm"
    ],
    "a": 2,
    "why": "High NA and short focal length force the 100× to work extremely close, about 0.1 to 0.2 mm."
   },
   {
    "q": "Parfocal objectives:",
    "c": [
     "all have the same NA",
     "all magnify the same",
     "never need oil",
     "stay nearly in focus when you switch between them"
    ],
    "a": 3,
    "why": "They share the same parfocal distance, so focus is nearly kept when the nosepiece turns."
   },
   {
    "q": "Why must a high-NA lens be close to the specimen?",
    "c": [
     "To make it cheaper",
     "To heat the specimen",
     "To catch a wide cone of light from each point",
     "To reduce magnification"
    ],
    "a": 2,
    "why": "A wide cone can only be captured by a lens of reasonable size if it sits very near the point."
   },
   {
    "q": "What is the standard coverslip thickness most objectives expect?",
    "c": [
     "1 mm",
     "0.017 mm",
     "0.17 mm",
     "0.5 mm"
    ],
    "a": 2,
    "why": "Objectives marked 0.17 are corrected for a 0.17 mm (number 1.5) coverslip."
   }
  ]
 },
 {
  "id": "u1-08",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "beginner",
  "title": "Field of view",
  "idea": "<p>The <b>field of view (FOV)</b> is the round area of the specimen you see when you look into the eyepiece. As magnification rises, the circle covers a smaller and smaller patch of the slide.</p><p>You can work it out exactly. Every eyepiece has a <b>field number (FN)</b>, the diameter in millimetres of the circular opening (the <b>field stop</b>) inside it, which sets the edge of the view. Then: <b>FOV diameter = FN ÷ objective magnification</b>. If the microscope has an extra magnifier in the head, divide by that too.</p><p>Typical field numbers: basic student eyepieces 18 mm, standard 20 mm, widefield 22 mm, and research eyepieces 25 to 26.5 mm. The FN is often printed on the eyepiece, for example 10×/20 or WF10×/22.</p><p>With FN 20: at 4× the view is 5 mm across; at 10×, 2 mm; at 40×, 0.5 mm (500 µm); at 100×, 0.2 mm (200 µm). With FN 22 the numbers are 10% larger: 5.5, 2.2, 0.55 and 0.22 mm.</p><p>Knowing the FOV lets you <b>estimate size</b>: if 5 cells fit across a 500 µm field, each is about 100 µm. It also explains why you always <b>find things at low power first</b>: the 4× field is 625 times larger in area than the 100× field, so the object is far easier to locate.</p><p>A camera sees less than the eye. A camera sensor is a rectangle, and its size divided by the total magnification onto the sensor gives the area recorded. A sensor 13.3 mm wide behind a 40× objective with a 1× adapter records a strip 0.33 mm wide, smaller than the 0.5 mm the eye sees.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='100' r='90' style='fill:var(--soft)' stroke='currentColor'/><circle cx='110' cy='100' r='36' fill='none' stroke='currentColor'/><circle cx='110' cy='100' r='9' style='fill:var(--acc)' opacity='0.6' stroke='currentColor'/><circle cx='110' cy='100' r='3.6' fill='currentColor'/><line x1='214' y1='36' x2='174' y2='37' stroke='currentColor' opacity='0.6'/><line x1='214' y1='80' x2='141' y2='82' stroke='currentColor' opacity='0.6'/><line x1='214' y1='120' x2='117' y2='104' stroke='currentColor' opacity='0.6'/><line x1='214' y1='160' x2='112' y2='103' stroke='currentColor' opacity='0.6'/><text x='218' y='40' font-size='12' fill='currentColor'>4×: 5 mm</text><text x='218' y='84' font-size='12' fill='currentColor'>10×: 2 mm</text><text x='218' y='124' font-size='12' fill='currentColor'>40×: 0.5 mm</text><text x='218' y='164' font-size='12' fill='currentColor'>100×: 0.2 mm</text></svg>",
   "caption": "Field of view at each objective with a field number 20 eyepiece, drawn to scale. The 100× field is a tiny dot inside the 4× field."
  },
  "example": "<p>With a 10×/20 eyepiece, here is what fits across the view:</p><ul><li>4× (5 mm): a whole flea (about 1.5 to 3 mm long) or a dust mite (about 0.3 mm) with lots of room.</li><li>10× (2 mm): about 8 onion skin cells end to end (each about 250 µm long).</li><li>40× (0.5 mm): about 65 red blood cells in a row (each 7.5 µm).</li><li>100× (0.2 mm): about 27 red blood cells, or about 100 <i>E. coli</i> bacteria lying end to end (each about 2 µm).</li></ul><p>Measuring trick: a cheek cell that spans about one tenth of the 40× field is about 0.5 mm ÷ 10 = 50 µm across.</p>",
  "mistakes": [
   "The field of view is the same at every power. It shrinks in proportion to magnification: 10 times the power, one tenth the width.",
   "Higher eyepiece magnification shows a wider area. A higher eyepiece usually has a smaller field number relative to its power, giving a narrower view.",
   "The camera shows exactly what the eye sees. Most camera sensors record a smaller, rectangular part of the round eyepiece field.",
   "Start looking at high power to save time. At high power the field is tiny and the object is hard to find; always find and centre at low power first."
  ],
  "quiz": [
   {
    "q": "FOV diameter equals:",
    "c": [
     "field number × objective magnification",
     "NA ÷ magnification",
     "field number ÷ objective magnification",
     "eyepiece × objective"
    ],
    "a": 2,
    "why": "The field number (mm) divided by the objective's magnification gives the real width of specimen seen."
   },
   {
    "q": "With an FN 20 eyepiece and a 40× objective, the field of view is:",
    "c": [
     "5 mm",
     "2 mm",
     "0.5 mm",
     "0.05 mm"
    ],
    "a": 2,
    "why": "20 ÷ 40 = 0.5 mm, which is 500 µm."
   },
   {
    "q": "About how many 7.5 µm red blood cells fit across a 0.5 mm field?",
    "c": [
     "about 7",
     "about 65",
     "about 650",
     "about 6500"
    ],
    "a": 1,
    "why": "500 µm ÷ 7.5 µm ≈ 67."
   },
   {
    "q": "Why find a specimen at low power first?",
    "c": [
     "Low power is brighter only",
     "High power lenses are fragile only",
     "The field is much larger, so the object is easy to locate",
     "Low power has more resolution"
    ],
    "a": 2,
    "why": "A 4× field has hundreds of times the area of a 100× field."
   },
   {
    "q": "A widefield eyepiece marked 10×/22 has a field number of:",
    "c": [
     "10 mm",
     "220 mm",
     "2.2 mm",
     "22 mm"
    ],
    "a": 3,
    "why": "The number after the slash is the field number in millimetres."
   }
  ]
 },
 {
  "id": "u1-09",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Depth of field",
  "idea": "<p><b>Depth of field</b> is the thickness of the specimen that looks sharp at the same time. Things above or below that slice are blurred. At low power the slice is thick; at high power it is extremely thin.</p><p>Measured values for common objectives (from the Nikon and Olympus microscopy primers): 4× / 0.10 about 15.5 µm; 10× / 0.25 about 8.5 µm; 20× / 0.40 about 5.8 µm; 40× / 0.65 about 1.0 µm; 60× / 0.85 about 0.4 µm; 100× / 0.95 about 0.19 µm. A typical cell is 5 to 20 µm thick, so at 40× you see only a thin slice of it at once.</p><p>The physics: d = λ × n ÷ NA² + n × e ÷ (M × NA). The first part comes from the wave nature of light, and it falls with NA <b>squared</b>, so doubling NA cuts it to a quarter. The second part depends on the smallest detail your eye or camera can detect (e) and on the magnification M. At high NA the first part dominates.</p><p>A thin focus slice is a feature, not only a nuisance. By slowly turning the <b>fine focus</b> up and down you move the slice through the specimen, layer by layer, a technique called <b>optical sectioning</b>. Your sense of depth comes from watching what sharpens and what blurs as you go: the top surface of a cell first, then its middle with the nucleus, then the bottom. The fine focus knob usually has small marks worth 1 to 2.5 µm each (for example 2.5 µm on the Olympus CX43), so you can even measure thickness.</p><p>Two modern tools build on this. <b>Confocal microscopes</b> use a pinhole to reject light from outside the focus slice and take a clean stack of slices, which a computer turns into a 3D model. <b>Focus stacking</b> (extended depth of field) takes many photos at different focus settings and merges the sharp parts of each into one all-in-focus picture.</p><p>Closing the condenser iris lowers the effective NA and slightly deepens the field, but it costs resolution and adds diffraction fringes. It is a trade, not a free gain.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><ellipse cx='80' cy='40' rx='22' ry='6' style='fill:var(--soft)' stroke='currentColor'/><line x1='58' y1='40' x2='80' y2='130' stroke='currentColor'/><line x1='102' y1='40' x2='80' y2='130' stroke='currentColor'/><rect x='30' y='100' width='100' height='60' style='fill:var(--soft)' stroke='currentColor' opacity='0.6'/><rect x='30' y='112' width='100' height='36' style='fill:var(--acc)' opacity='0.5'/><ellipse cx='240' cy='92' rx='48' ry='8' style='fill:var(--soft)' stroke='currentColor'/><line x1='192' y1='92' x2='240' y2='130' stroke='currentColor'/><line x1='288' y1='92' x2='240' y2='130' stroke='currentColor'/><rect x='190' y='100' width='100' height='60' style='fill:var(--soft)' stroke='currentColor' opacity='0.6'/><rect x='190' y='127' width='100' height='6' style='fill:var(--acc)' opacity='0.8'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='80' y='180'>low NA</text><text x='80' y='196'>thick sharp slice</text><text x='240' y='180'>high NA</text><text x='240' y='196'>thin sharp slice</text></g></svg>",
   "caption": "The coloured band shows the part of the specimen in focus. A narrow light cone (low NA, left) keeps a thick slice sharp; a wide cone (high NA, right) keeps only a very thin slice sharp."
  },
  "example": "<p>An onion skin layer is roughly 20 to 30 µm thick. At 4× (depth of field about 15 µm) most of the layer looks sharp at once. At 40× (about 1 µm) you see either the top wall or the nucleus or the bottom wall, and you must turn the fine focus to move through them.</p><p>Using the wave part of the formula for a 100× oil lens with NA 1.40 in green light: 0.55 µm × 1.515 ÷ 1.40² ≈ 0.43 µm. A bacterium 1 µm thick is therefore about two focus slices deep, which is why its outline seems to change as you focus.</p>",
  "mistakes": [
   "A blurry part of the image means the lens is bad. At high power it often just lies above or below the thin focus slice; turn the fine focus.",
   "Depth of field and working distance are the same thing. Working distance is the gap to the slide; depth of field is the thickness of specimen in focus.",
   "Closing the iris is a free way to get more depth. It adds depth but lowers resolution and adds fringes.",
   "Higher magnification alone thins the slice. It is mainly the higher NA that thins it, falling with NA squared."
  ],
  "quiz": [
   {
    "q": "About how thick is the in-focus slice of a 40×/0.65 objective?",
    "c": [
     "about 1 µm",
     "about 15 µm",
     "about 100 µm",
     "about 1 mm"
    ],
    "a": 0,
    "why": "Primer tables give about 1.0 µm for a 40×/0.65 objective."
   },
   {
    "q": "Depth of field falls mainly with:",
    "c": [
     "field number",
     "NA squared",
     "eyepiece power",
     "lamp brightness"
    ],
    "a": 1,
    "why": "The wave term λn/NA² dominates at high NA, so doubling NA quarters the depth."
   },
   {
    "q": "What is optical sectioning?",
    "c": [
     "Cutting the specimen with a knife",
     "Splitting light into colours",
     "Using two eyepieces",
     "Moving a thin focus slice up and down through the specimen to view layers"
    ],
    "a": 3,
    "why": "Focusing through the specimen shows one thin layer at a time, building a 3D picture."
   },
   {
    "q": "Focus stacking produces:",
    "c": [
     "an all-in-focus picture from many photos at different focus settings",
     "a darker image",
     "higher NA",
     "a phase contrast image"
    ],
    "a": 0,
    "why": "It merges the sharp parts of a series of differently focused photos."
   },
   {
    "q": "Why does a 5 µm thick cell not look fully sharp at 100×?",
    "c": [
     "The depth of field (under 0.5 µm) is much thinner than the cell",
     "The cell is moving",
     "The eyepiece is dirty",
     "Oil blurs it"
    ],
    "a": 0,
    "why": "Only a slice about 0.2 to 0.5 µm thick is in focus at once."
   }
  ]
 },
 {
  "id": "u1-10",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Contrast",
  "idea": "<p><b>Contrast</b> is the difference in brightness or colour between an object and its background. Without contrast, even a perfectly resolved object is invisible, like a clean glass marble in a glass of water. Under good conditions the eye notices brightness differences of only a few percent, so anything weaker is lost.</p><p>Most living cells are about 70% water, very thin and nearly colourless, so they absorb almost no light. What they do is slow light slightly. Cell contents have a refractive index of about 1.36 to 1.38, water about 1.33. Light passing through the cell comes out slightly <b>delayed</b> (shifted in <b>phase</b>, meaning its wave peaks arrive a bit later), but the eye cannot see phase, only brightness and colour.</p><p>Ways to make contrast:</p><ul><li><b>Absorption and stains</b>: dyes that soak into certain parts. Iodine turns starch blue-black; methylene blue darkens nuclei; H and E (hematoxylin and eosin) colour nuclei purple-blue and cytoplasm pink; the Gram stain makes bacteria purple or pink. Most stains need dead, fixed cells.</li><li><b>Closing the condenser iris</b>: a quick trick that boosts contrast in clear specimens, at the cost of resolution.</li><li><b>Darkfield</b>: a ring-shaped beam lights the specimen from such a steep angle that no direct light enters the objective. Only light scattered by the specimen is seen, so objects glow bright on a black background.</li><li><b>Phase contrast</b>: invented by Frits Zernike (Nobel Prize in Physics, 1953). A ring in the condenser and a matching ring in the objective turn phase delays into brightness differences, so live, unstained cells appear dark on grey. Bright halos at edges are a known side effect.</li><li><b>DIC</b> (differential interference contrast, also called Nomarski): uses polarized light split into two beams a fraction of a micrometre apart, giving a 3D-looking, shadow-cast relief.</li><li><b>Fluorescence</b>: molecules that absorb one colour and glow in a longer-wavelength colour. Filters block the light that lit the sample, so only the glow is seen, bright on black. Green fluorescent protein (GFP) won the 2008 Nobel Prize in Chemistry (Shimomura, Chalfie, Tsien).</li><li><b>Polarization</b>: two polarizing filters set crossed so the field is black. Materials that split light into two paths with different speeds (<b>birefringent</b> materials such as crystals, starch grains, muscle fibres and bone) shine through brightly.</li></ul><p>Electron microscopes have the same problem: biological material is mostly light atoms. They add contrast with heavy-metal stains such as uranyl acetate, osmium and lead citrate.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='30' width='66' height='66' fill='none' stroke='currentColor'/><circle cx='43' cy='63' r='22' fill='none' stroke='currentColor' opacity='0.25'/><circle cx='46' cy='60' r='7' fill='none' stroke='currentColor' opacity='0.25'/><rect x='88' y='30' width='66' height='66' fill='none' stroke='currentColor'/><circle cx='121' cy='63' r='22' style='fill:var(--acc2)' opacity='0.45' stroke='currentColor'/><circle cx='124' cy='60' r='7' style='fill:var(--acc)'/><rect x='166' y='30' width='66' height='66' fill='#000' stroke='currentColor'/><circle cx='199' cy='63' r='22' fill='none' stroke='#fff' stroke-width='2'/><circle cx='202' cy='60' r='7' fill='none' stroke='#fff' opacity='0.7'/><rect x='244' y='30' width='66' height='66' fill='#000' stroke='currentColor'/><circle cx='277' cy='63' r='22' fill='none' stroke='#555'/><circle cx='280' cy='60' r='7' style='fill:var(--acc2)'/><circle cx='268' cy='72' r='3' style='fill:var(--acc)'/><circle cx='287' cy='74' r='3' style='fill:var(--acc)'/><text x='43' y='116' font-size='12' fill='currentColor' text-anchor='middle'>brightfield</text><text x='121' y='116' font-size='12' fill='currentColor' text-anchor='middle'>stained</text><text x='199' y='116' font-size='12' fill='currentColor' text-anchor='middle'>darkfield</text><text x='277' y='116' font-size='12' fill='currentColor' text-anchor='middle'>fluorescence</text><text x='43' y='134' font-size='12' fill='currentColor' text-anchor='middle'>faint</text><text x='121' y='134' font-size='12' fill='currentColor' text-anchor='middle'>coloured</text><text x='199' y='134' font-size='12' fill='currentColor' text-anchor='middle'>edges shine</text><text x='277' y='134' font-size='12' fill='currentColor' text-anchor='middle'>labels glow</text><text x='160' y='176' font-size='12' fill='currentColor' text-anchor='middle'>four ways a clear cell can be made visible</text></svg>",
   "caption": "A clear cell is nearly invisible in plain brightfield. Stains add colour; darkfield shows only scattered light, so edges glow on black; fluorescence shows only labelled parts glowing."
  },
  "example": "<p>A cheek cell is about 5 µm thick in its middle. If its contents have a refractive index 0.03 higher than the surrounding water, light through it is delayed by 5 µm × 0.03 = 0.15 µm. For green light (0.55 µm) that is about a quarter of a wavelength. Brightfield shows almost nothing, but a phase contrast microscope is designed to turn about a quarter-wave delay into a strong dark-grey contrast, so the cell, its nucleus and tiny granules stand out clearly while it is still alive.</p><p>A drop of methylene blue on the same cells stains the nuclei deep blue within a minute, giving strong contrast in ordinary brightfield, but it also kills the cells.</p>",
  "mistakes": [
   "If you can't see it, the microscope isn't powerful enough. Often the object is resolved but has no contrast; change the lighting method or stain it.",
   "Staining is always the best way. Most stains kill cells and some distort them; phase, DIC and darkfield work on living cells.",
   "Darkfield and fluorescence are the same because both are bright on black. Darkfield shows scattered light of the same colour; fluorescence shows new light of a longer wavelength emitted by labelled molecules.",
   "Closing the iris all the way gives the best image. It boosts contrast but lowers resolution and adds diffraction fringes."
  ],
  "quiz": [
   {
    "q": "Why are living, unstained cells hard to see in brightfield?",
    "c": [
     "They are too small",
     "They absorb very little light and mainly shift its phase",
     "They move too fast",
     "They are too bright"
    ],
    "a": 1,
    "why": "Cells are thin and mostly water; they delay light (phase) but barely dim it, and the eye cannot see phase."
   },
   {
    "q": "Who invented phase contrast?",
    "c": [
     "Ernst Abbe",
     "Antonie van Leeuwenhoek",
     "Frits Zernike",
     "August Köhler"
    ],
    "a": 2,
    "why": "Zernike developed phase contrast and won the 1953 Nobel Prize in Physics for it."
   },
   {
    "q": "In darkfield microscopy, the background looks:",
    "c": [
     "white",
     "black",
     "grey",
     "pink"
    ],
    "a": 1,
    "why": "No direct light enters the objective, so only scattered light from the specimen is seen against black."
   },
   {
    "q": "Fluorescent molecules glow in:",
    "c": [
     "a longer wavelength than the light that lit them",
     "a shorter wavelength",
     "the same colour that lit them",
     "only ultraviolet"
    ],
    "a": 0,
    "why": "Some energy is lost, so emitted light has a longer wavelength; filters separate it from the exciting light."
   },
   {
    "q": "Which method makes crystals and starch shine bright on a black field?",
    "c": [
     "Phase contrast",
     "Crossed polarizers",
     "Darkfield",
     "Iodine stain"
    ],
    "a": 1,
    "why": "Birefringent materials rotate polarized light, letting it through crossed polarizers."
   }
  ]
 },
 {
  "id": "u1-11",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Light and wavelength",
  "idea": "<p>Light is a wave, and its <b>wavelength</b> (λ, the distance from one wave peak to the next) sets its colour. Human eyes see roughly 380 to 750 nm; in microscopy people usually say 400 to 700 nm. Violet is near 400 nm, blue 450 to 490, green 500 to 570, yellow about 580, orange about 600, and red 620 to 700 nm. Eyes are most sensitive to green, near 555 nm, which is why 550 nm is used in most textbook calculations.</p><p>Resolution scales with wavelength: d = 0.61 × λ ÷ NA. Halve the wavelength and you halve the smallest resolvable gap. That is why blue light shows slightly finer detail than red, and why many older microscopes came with a blue or green filter. Green filters were also popular because simple achromat lenses are best corrected for green, and the eye is most sensitive there.</p><p><b>Ultraviolet (UV)</b> light, below 400 nm, resolves finer still. August Köhler built a UV microscope at Zeiss in 1904 using 275 nm light. But ordinary glass absorbs UV below about 350 nm, so quartz lenses are needed, the eye cannot see UV (a camera or screen must), and UV damages living cells.</p><p><b>X-rays</b> are much shorter. Soft X-ray microscopes work in the water window, about 2.3 to 4.4 nm, where water is fairly see-through but carbon is not, and they reach about 25 to 30 nm resolution in whole, frozen cells. Their lenses (zone plates, rings of metal patterned at nanometre scale) are hard to make, which limits them.</p><p><b>Electrons</b> also behave as waves, as Louis de Broglie proposed in 1924. Their wavelength is λ = h ÷ p (Planck's constant divided by momentum), so faster electrons have shorter waves. At 100 kV (kilovolts, the voltage that speeds them up) it is 3.70 pm; at 200 kV, 2.51 pm; at 300 kV, 1.97 pm. A picometre (pm) is a thousandth of a nanometre, so 300 kV electrons have a wavelength about 280,000 times shorter than green light.</p><p>Electron lenses are magnetic coils with built-in faults, so they can only use very small angles, an NA of about 0.01 to 0.03. That is why electron microscopes resolve about 0.05 to 0.2 nm rather than the picometre their wavelength would suggest. Still, that is enough to see individual atoms.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='spec' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='#7a00d6'/><stop offset='0.17' stop-color='#2a3cff'/><stop offset='0.33' stop-color='#00b7ff'/><stop offset='0.5' stop-color='#22d33a'/><stop offset='0.62' stop-color='#ffe600'/><stop offset='0.75' stop-color='#ff8a00'/><stop offset='1' stop-color='#d40000'/></linearGradient></defs><text x='20' y='20' font-size='12' fill='currentColor'>visible light</text><rect x='20' y='28' width='280' height='26' fill='url(#spec)'/><text x='20' y='72' font-size='12' fill='currentColor' text-anchor='middle'>400</text><text x='113' y='72' font-size='12' fill='currentColor' text-anchor='middle'>500</text><text x='207' y='72' font-size='12' fill='currentColor' text-anchor='middle'>600</text><text x='300' y='72' font-size='12' fill='currentColor' text-anchor='end'>700 nm</text><line x1='20' y1='130' x2='300' y2='130' stroke='currentColor'/><circle cx='32' cy='130' r='4' style='fill:var(--acc)'/><circle cx='48' cy='130' r='4' style='fill:var(--acc2)'/><circle cx='138' cy='130' r='4' style='fill:var(--acc2)'/><circle cx='286' cy='130' r='4' style='fill:var(--acc)'/><text x='24' y='118' font-size='12' fill='currentColor'>light</text><text x='52' y='150' font-size='12' fill='currentColor'>UV</text><text x='138' y='118' font-size='12' fill='currentColor' text-anchor='middle'>X-ray 3 nm</text><text x='300' y='118' font-size='12' fill='currentColor' text-anchor='end'>electron 2 pm</text><text x='20' y='170' font-size='12' fill='currentColor'>1 µm</text><text x='160' y='170' font-size='12' fill='currentColor' text-anchor='middle'>1 nm</text><text x='300' y='170' font-size='12' fill='currentColor' text-anchor='end'>1 pm</text><text x='160' y='192' font-size='12' fill='currentColor' text-anchor='middle'>lower scale: each third = 1000 times shorter</text></svg>",
   "caption": "Top: the visible spectrum, 400 to 700 nm. Bottom: a log scale of wavelengths used in microscopy, from visible light down through ultraviolet and X-rays to electrons at a few picometres."
  },
  "example": "<p>Same lens, two colours: a 100× / 1.40 oil objective resolves 0.61 × 450 ÷ 1.40 ≈ 196 nm in blue light, but 0.61 × 650 ÷ 1.40 ≈ 283 nm in red light. In a fluorescence image, a red-glowing label is therefore a little blurrier than a blue-glowing one.</p><p>A 200 kV transmission electron microscope uses electrons with λ = 2.51 pm. With a lens of NA about 0.02, d ≈ 0.61 × 2.51 ÷ 0.02 ≈ 77 pm, roughly 0.08 nm, which is less than the spacing between atoms in a metal (about 0.25 to 0.3 nm). That is why such microscopes can image atomic columns.</p>",
  "mistakes": [
   "Red light gives the sharpest image because it is brightest. Shorter wavelengths (blue, violet) give finer resolution.",
   "Ultraviolet would make every microscope better. Glass blocks it, eyes cannot see it, and it damages living cells.",
   "Electron microscopes resolve detail equal to their wavelength. Lens faults limit their usable angle, so they resolve about 0.05 to 0.2 nm, roughly 20 to 100 times worse than the wavelength.",
   "Electrons are particles, so wavelength does not apply. Electrons behave as waves too, with λ = h ÷ p, which is the basis of all electron microscopy."
  ],
  "quiz": [
   {
    "q": "Roughly what wavelength range can human eyes see?",
    "c": [
     "400 to 700 nm",
     "40 to 70 nm",
     "4 to 7 µm",
     "400 to 700 pm"
    ],
    "a": 0,
    "why": "Visible light spans about 400 (violet) to 700 nm (red), a little wider at the extremes."
   },
   {
    "q": "Which light resolves the finest detail with the same lens?",
    "c": [
     "Red",
     "Blue",
     "Green",
     "Orange"
    ],
    "a": 1,
    "why": "Resolution is proportional to wavelength, and blue has the shortest wavelength of these."
   },
   {
    "q": "What is the electron wavelength at 300 kV?",
    "c": [
     "about 2 nm",
     "about 2 pm",
     "about 550 nm",
     "about 0.2 mm"
    ],
    "a": 1,
    "why": "Relativistic calculation gives 1.97 pm at 300 kV."
   },
   {
    "q": "Why do UV microscopes need quartz lenses?",
    "c": [
     "Ordinary glass absorbs UV below about 350 nm",
     "Quartz is cheaper",
     "Quartz magnifies more",
     "UV melts glass"
    ],
    "a": 0,
    "why": "Ordinary optical glass absorbs short UV, while fused quartz transmits it."
   },
   {
    "q": "Why can't an electron microscope resolve down to its 2 pm wavelength?",
    "c": [
     "Electrons are too bright",
     "Atoms are bigger than 2 pm",
     "The screen is too small",
     "Magnetic lenses have faults that limit the usable angle (NA)"
    ],
    "a": 3,
    "why": "Aberrations restrict electron lenses to tiny NA, so resolution is tens of picometres, not 2 pm."
   }
  ]
 },
 {
  "id": "u1-12",
  "unit": 1,
  "unitName": "How microscopes work",
  "level": "intermediate",
  "title": "Brightness and the light budget",
  "idea": "<p>As you turn to higher power, the view gets dimmer. The reason is simple geometry: the same light is spread over a bigger image. Doubling magnification spreads light over four times the area, so the image would be four times dimmer if nothing else changed.</p><p>Higher-NA lenses catch more light, which partly makes up for it. For ordinary transmitted light, image brightness goes roughly as <b>(NA ÷ M)²</b>, where M is the magnification. For <b>fluorescence</b> seen through the objective (epi-fluorescence, where the objective both delivers the light and collects the glow) it goes as <b>NA⁴ ÷ M²</b>, so NA matters enormously: a 40× / 1.30 oil lens gives (1.30 ÷ 0.65)⁴ = 16 times the brightness of a 40× / 0.65 dry lens.</p><p>The <b>condenser</b> gathers light from the lamp and focuses it on the specimen. It has two diaphragms (adjustable openings):</p><ul><li>The <b>aperture iris diaphragm</b>, in the condenser, sets the angle of the light cone, which is the condenser's NA. Open: more resolution and light, less contrast. Closed: more contrast and depth, but lower resolution and dark fringes. A common starting point is about 70 to 80% of the objective's NA.</li><li>The <b>field diaphragm</b>, in the base, sets how wide an area is lit. It should be opened only just past the edge of the view. Lighting a larger area only adds scattered light.</li></ul><p><b>Glare</b> (also called flare) is stray light bouncing around inside the optics and washing out the image. It comes from an over-opened field diaphragm, dirty lenses, and reflections from glass surfaces. Each uncoated glass-air surface reflects about 4% of the light; anti-reflection coatings cut this to under 0.5%. A modern objective can have 10 to 20 surfaces, so coatings are essential.</p><p>Control brightness with the <b>dimmer</b> (or with neutral density filters, grey filters that cut light evenly), not by closing the iris. The iris is for contrast and resolution. With halogen lamps, dimming also makes the light yellower (lower colour temperature); LED lamps keep their colour.</p><p>On camera-equipped microscopes, a <b>beam splitter</b> may send part of the light to the camera (for example 80% to the camera and 20% to the eyes), which also changes what you see through the eyepieces.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><text x='160' y='18' font-size='12' fill='currentColor' text-anchor='middle'>relative brightness, (NA ÷ M)², 10× = 100</text><line x1='20' y1='160' x2='310' y2='160' stroke='currentColor'/><rect x='45' y='50' width='40' height='110' style='fill:var(--acc)' opacity='0.8'/><rect x='115' y='50' width='40' height='110' style='fill:var(--acc)' opacity='0.8'/><rect x='185' y='114' width='40' height='46' style='fill:var(--acc2)' opacity='0.8'/><rect x='255' y='132' width='40' height='28' style='fill:var(--acc2)' opacity='0.8'/><text x='65' y='44' font-size='12' fill='currentColor' text-anchor='middle'>100</text><text x='135' y='44' font-size='12' fill='currentColor' text-anchor='middle'>100</text><text x='205' y='108' font-size='12' fill='currentColor' text-anchor='middle'>42</text><text x='275' y='126' font-size='12' fill='currentColor' text-anchor='middle'>25</text><text x='65' y='178' font-size='12' fill='currentColor' text-anchor='middle'>4×/0.10</text><text x='135' y='178' font-size='12' fill='currentColor' text-anchor='middle'>10×/0.25</text><text x='205' y='178' font-size='12' fill='currentColor' text-anchor='middle'>40×/0.65</text><text x='275' y='178' font-size='12' fill='currentColor' text-anchor='middle'>100×/1.25</text></svg>",
   "caption": "Relative transmitted-light brightness for common objectives. The 4× and 10× are about equal, but the 40× gives less than half the light and the 100× oil about a quarter."
  },
  "example": "<p>Using (NA ÷ M)²: the 10× / 0.25 gives (0.025)² = 0.000625; the 100× / 1.25 gives (0.0125)² = 0.000156, about 4 times dimmer. That is why you usually turn the dimmer up when moving to oil.</p><p>Light lost to reflections: an optical path with 20 uncoated surfaces passes 0.96²⁰ ≈ 44% of the light, losing more than half and scattering much of it as glare. With coatings at 0.5% per surface it passes 0.995²⁰ ≈ 90%.</p>",
  "mistakes": [
   "Use the iris to make the image dimmer. The iris controls resolution and contrast; use the dimmer or a neutral density filter for brightness.",
   "Open the field diaphragm all the way for the best light. Opening it past the field of view only adds glare.",
   "High power is dim because the lens is worse. It is mostly because the light is spread over a larger image area.",
   "Turning the lamp to maximum is harmless. Very bright light can fade stains and fluorescent dyes, heat and kill living samples, and dazzle the eye."
  ],
  "quiz": [
   {
    "q": "Why does the image dim at higher magnification?",
    "c": [
     "The lens absorbs more",
     "The eyepiece blocks light",
     "The lamp gets weaker",
     "The same light is spread over a larger image area"
    ],
    "a": 3,
    "why": "Brightness falls with magnification squared because light spreads over a bigger area."
   },
   {
    "q": "What should you use to make the image dimmer?",
    "c": [
     "The dimmer or a neutral density filter",
     "Lower the condenser all the way",
     "Close the aperture iris",
     "Close the field diaphragm"
    ],
    "a": 0,
    "why": "The iris and field diaphragm have other jobs; the dimmer controls brightness without changing resolution."
   },
   {
    "q": "The field diaphragm should be opened:",
    "c": [
     "just past the edge of the field of view",
     "fully at all times",
     "until the image turns blue",
     "only at 4×"
    ],
    "a": 0,
    "why": "Lighting only what you see keeps stray light and glare down."
   },
   {
    "q": "In epi-fluorescence, brightness goes roughly as:",
    "c": [
     "NA ÷ M⁴",
     "M ÷ NA",
     "NA × M",
     "NA⁴ ÷ M²"
    ],
    "a": 3,
    "why": "The objective both delivers and collects light, giving an NA to the fourth power dependence."
   },
   {
    "q": "About how much light does one uncoated glass-air surface reflect?",
    "c": [
     "0.04%",
     "40%",
     "4%",
     "14%"
    ],
    "a": 2,
    "why": "Uncoated glass reflects about 4% per surface; coatings reduce it to under 0.5%."
   }
  ]
 },
 {
  "id": "u2-01",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "beginner",
  "title": "The whole instrument tour",
  "idea": "<p>A compound microscope has four groups of parts: parts you look through, parts that hold and move the specimen, parts that focus, and parts that light the specimen. Learning each one's job makes everything else easier.</p><p><b>Viewing parts.</b> The <b>head</b> sits on top and holds the eyepieces; on a <b>binocular</b> head (two eyepieces) a prism splits the light to both eyes, and a <b>trinocular</b> head has a third port for a camera. The <b>eyepieces</b> (also called <b>oculars</b>) are the lenses you look into, usually 10×. A <b>diopter adjustment</b> ring on one or both eyepieces corrects for a difference between your two eyes, usually by about ±5 dioptres (units of lens strength). The <b>interpupillary distance</b> adjustment slides or hinges the eyepieces to match the gap between your pupils, about 48 to 75 mm on most heads. The <b>tube</b> carries light from the objective up to the head.</p><p><b>Optical parts near the specimen.</b> The <b>nosepiece</b> (also called the <b>turret</b> or revolving nosepiece) is a rotating disc holding 3 to 7 <b>objectives</b>, the main lenses that do most of the magnifying and decide the resolution. Common sets are 4×, 10×, 40× and 100× oil. The nosepiece clicks into place (a <b>detent</b>) so each lens lines up exactly.</p><p><b>Stage parts.</b> The <b>stage</b> is the flat platform the slide sits on, with a hole for light. Simple stages use two spring <b>stage clips</b>. Most lab microscopes have a <b>mechanical stage</b>: a slide holder moved by two <b>stage control knobs</b>, one for left-right (X) and one for forward-back (Y), often stacked on one shaft under the stage.</p><p><b>Focus parts.</b> The large <b>coarse focus knob</b> moves the stage (or, on some models, the head) quickly for rough focusing at low power. The small <b>fine focus knob</b>, usually on the same shaft, moves it slowly for sharp focus at any power. A <b>tension</b> collar sets how stiff the coarse knob feels, and a <b>stage stop</b> (rack stop) limits how high the stage can go.</p><p><b>Lighting parts.</b> The <b>illuminator</b> (light source) in the base is usually an LED, or on older models a halogen bulb, with a <b>dimmer</b> knob for brightness. The <b>field diaphragm</b>, an adjustable opening above the lamp, sets how wide an area is lit. The <b>condenser</b>, under the stage, focuses the light onto the specimen; it moves up and down with its own knob and contains the <b>aperture iris diaphragm</b>, a ring of thin blades opened and closed by a small lever to set the light cone's angle. A <b>filter holder</b> under the condenser takes coloured, neutral density (grey) or polarizing filters.</p><p><b>Frame.</b> The <b>arm</b> is the curved or upright back that connects head to base and is the handle for carrying. The <b>base</b> is the heavy foot that keeps it steady and holds the lamp and switches.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 215' xmlns='http://www.w3.org/2000/svg'><rect x='70' y='192' width='160' height='16' rx='4' style='fill:var(--soft)' stroke='currentColor'/><rect x='188' y='55' width='22' height='137' style='fill:var(--soft)' stroke='currentColor'/><rect x='95' y='42' width='115' height='22' rx='4' style='fill:var(--soft)' stroke='currentColor'/><polygon points='115,42 135,42 112,12 92,12' style='fill:var(--soft)' stroke='currentColor'/><rect x='88' y='4' width='28' height='9' style='fill:var(--acc2)' stroke='currentColor'/><polygon points='110,64 162,64 154,76 118,76' style='fill:var(--soft)' stroke='currentColor'/><rect x='118' y='76' width='10' height='22' fill='none' stroke='currentColor'/><rect x='134' y='76' width='12' height='34' style='fill:var(--acc)' opacity='0.7' stroke='currentColor'/><rect x='150' y='76' width='9' height='18' fill='none' stroke='currentColor'/><rect x='70' y='122' width='125' height='7' style='fill:var(--soft)' stroke='currentColor'/><rect x='128' y='131' width='24' height='12' style='fill:var(--soft)' stroke='currentColor'/><line x1='152' y1='137' x2='163' y2='140' stroke='currentColor' stroke-width='2'/><line x1='140' y1='172' x2='140' y2='143' stroke='currentColor' stroke-dasharray='3 3'/><circle cx='140' cy='180' r='8' style='fill:var(--acc)'/><circle cx='199' cy='150' r='11' style='fill:var(--soft)' stroke='currentColor'/><circle cx='199' cy='150' r='5' fill='none' stroke='currentColor'/><g font-size='12' fill='currentColor'><text x='4' y='14'>Eyepiece</text><text x='4' y='70'>Nosepiece</text><text x='4' y='96'>Objective</text><text x='4' y='126'>Stage</text><text x='4' y='146'>Condenser</text><text x='4' y='184'>Light source</text><text x='230' y='50'>Head</text><text x='230' y='90'>Arm</text><text x='230' y='128'>Iris lever</text><text x='230' y='154'>Focus knobs</text><text x='236' y='204'>Base</text></g><g stroke='currentColor' opacity='0.6'><line x1='58' y1='10' x2='88' y2='9'/><line x1='64' y1='66' x2='112' y2='69'/><line x1='60' y1='92' x2='118' y2='90'/><line x1='40' y1='122' x2='70' y2='125'/><line x1='66' y1='142' x2='128' y2='138'/><line x1='78' y1='180' x2='131' y2='180'/><line x1='227' y1='46' x2='210' y2='50'/><line x1='227' y1='86' x2='210' y2='90'/><line x1='227' y1='124' x2='164' y2='139'/><line x1='227' y1='150' x2='210' y2='150'/><line x1='234' y1='200' x2='230' y2='200'/></g></svg>",
   "caption": "Main parts of an upright compound microscope seen from the side. Light rises from the lamp in the base, through the condenser and specimen, into the objective, and up to the eyepiece."
  },
  "example": "<p>Setting up for a blood smear at 400×: switch on and turn the dimmer low; put the slide in the mechanical stage holder; swing the 10× objective into place; raise the condenser near the top; set the interpupillary distance until you see one round circle; focus with coarse then fine; adjust the diopter for your second eye; centre a good area with the stage knobs; turn the nosepiece to 40× and touch up the fine focus; open the field diaphragm just past the view and set the aperture iris to about 70 to 80% of the objective's NA; finally adjust brightness with the dimmer. Each part has one job, and using the right knob for each job gives the best picture.</p>",
  "mistakes": [
   "The eyepiece does most of the work. The objective does most of the magnifying and sets the resolution; the eyepiece only enlarges its image.",
   "The condenser is just a light. It is a lens system that shapes the light cone, and its iris and height strongly affect contrast and resolution.",
   "The aperture iris and field diaphragm do the same job. The field diaphragm sets how wide an area is lit; the aperture iris sets the angle of the light cone (resolution and contrast).",
   "The diopter ring is for magnification. It only corrects focus differences between your two eyes."
  ],
  "quiz": [
   {
    "q": "Which part holds and rotates the objectives?",
    "c": [
     "Stage",
     "Nosepiece (turret)",
     "Condenser",
     "Arm"
    ],
    "a": 1,
    "why": "The revolving nosepiece carries 3 to 7 objectives and clicks each into line."
   },
   {
    "q": "What does the aperture iris diaphragm control?",
    "c": [
     "The angle of the light cone from the condenser",
     "The area of the slide that is lit",
     "The magnification",
     "The diopter"
    ],
    "a": 0,
    "why": "The aperture iris sets the condenser's NA, trading resolution against contrast."
   },
   {
    "q": "Where is the field diaphragm usually found?",
    "c": [
     "In the eyepiece",
     "On the nosepiece",
     "On the stage clips",
     "In the base above the lamp"
    ],
    "a": 3,
    "why": "The field diaphragm sits in the base just above the light source."
   },
   {
    "q": "What is the interpupillary distance adjustment for?",
    "c": [
     "Matching the eyepieces to the gap between your eyes",
     "Moving the slide",
     "Changing the lamp colour",
     "Focusing the condenser"
    ],
    "a": 0,
    "why": "It moves the eyepieces apart or together so both eyes see one circle."
   },
   {
    "q": "Which two parts should you hold when carrying a microscope?",
    "c": [
     "Head and stage",
     "Eyepiece and nosepiece",
     "Arm and base",
     "Condenser and knob"
    ],
    "a": 2,
    "why": "The arm is the handle; the other hand goes under the base for support."
   }
  ]
 },
 {
  "id": "u2-02",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "intermediate",
  "title": "Objectives in detail",
  "idea": "<p>The objective is the most important and most expensive part of the microscope. Everything you need to know about it is printed on its barrel. A typical marking reads: <b>Plan 40× / 0.65 ∞ / 0.17 WD 0.56</b>.</p><ul><li><b>Plan</b>: the correction class (see below).</li><li><b>40×</b>: magnification. <b>0.65</b>: numerical aperture (NA), how wide a cone of light it collects.</li><li><b>∞</b>: designed for infinity optics (needs a tube lens). An older lens shows <b>160</b> here, meaning a 160 mm tube length.</li><li><b>0.17</b>: designed for a coverslip 0.17 mm thick. A dash (–) means coverslip thickness does not matter (low NA); <b>0</b> means use without a coverslip (common for metallurgy).</li><li><b>WD 0.56</b>: working distance in mm.</li><li>Immersion words: <b>Oil</b>, <b>Oel</b>, <b>HI</b> (homogeneous immersion) or <b>Imm</b> mean use immersion oil; <b>W</b> or <b>Water</b> means water; <b>Gly</b> means glycerol.</li><li>Others: <b>Ph1, Ph2, Ph3</b> for phase contrast ring sizes, <b>DIC</b> for differential interference contrast, <b>LWD</b> for long working distance, <b>Corr</b> for a correction collar (a turning ring that adjusts the lens for coverslip thickness or temperature).</li></ul><p><b>Colour rings</b> follow an international standard (ISO 8578). The magnification ring: 4× to 5× red, 10× yellow, 16× to 20× green, 25× to 32× turquoise, 40× to 50× light blue, 60× to 63× dark (cobalt) blue, 100× and above white. A second, thin ring near the tip shows the immersion medium: black for oil, white for water, orange for glycerol, red for special media.</p><p><b>Correction classes</b>. Lenses suffer from <b>aberrations</b>, faults where light does not focus to one point. The two big ones are <b>chromatic aberration</b> (different colours focus at different places) and <b>spherical aberration</b> (light through the lens edge focuses at a different depth than light through the centre). A third, <b>field curvature</b>, means the sharp image lies on a curved bowl, so the edge of the view is blurred when the centre is sharp.</p><ul><li><b>Achromat</b>: colour corrected for two wavelengths (red and blue) and spherical aberration for one (green). Cheapest; fine for teaching.</li><li><b>Fluorite</b> or <b>semi-apochromat</b>: uses special low-dispersion glass or calcium fluoride crystal; better colour correction and higher NA; good for fluorescence.</li><li><b>Apochromat</b> (<b>Apo</b>): colour corrected for three or four wavelengths and spherical for two or three; the highest NA for its magnification, for example 60× / 1.40 oil or 100× / 1.45 oil.</li><li><b>Plan</b> in front of any of these (Plan Achromat, Plan Apo) means the field is flattened, so the whole view is sharp at once.</li></ul><p><b>Spring-loaded tips</b> on 40× and 100× objectives let the front of the lens push back a little if it touches the slide. A few 100× oil lenses also have an <b>iris</b> ring that lowers their NA, used for darkfield.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><rect x='50' y='12' width='100' height='128' rx='6' style='fill:var(--soft)' stroke='currentColor'/><polygon points='58,140 142,140 125,182 75,182' style='fill:var(--soft)' stroke='currentColor'/><rect x='50' y='116' width='100' height='10' style='fill:var(--acc)'/><g font-size='13' fill='currentColor' text-anchor='middle'><text x='100' y='36'>Plan</text><text x='100' y='58'>40× / 0.65</text><text x='100' y='80'>∞ / 0.17</text><text x='100' y='102'>WD 0.56</text></g><g font-size='12' fill='currentColor'><text x='164' y='36'>correction: flat field</text><text x='164' y='58'>magnification / NA</text><text x='164' y='80'>∞ tube / 0.17 mm glass</text><text x='164' y='102'>working distance, mm</text><text x='164' y='126'>light blue ring: 40-50×</text><text x='164' y='176'>spring-loaded tip</text></g><g stroke='currentColor' opacity='0.5'><line x1='140' y1='32' x2='160' y2='32'/><line x1='140' y1='54' x2='160' y2='54'/><line x1='140' y1='76' x2='160' y2='76'/><line x1='140' y1='98' x2='160' y2='98'/><line x1='150' y1='122' x2='160' y2='122'/><line x1='132' y1='172' x2='160' y2='172'/></g></svg>",
   "caption": "Reading an objective barrel. Each line of text and the coloured ring tells you correction class, magnification, NA, optical design, coverslip thickness and working distance."
  },
  "example": "<p>Two real-world style examples:</p><ul><li><b>Plan Apo 60× / 1.40 Oil ∞ / 0.17 WD 0.13</b> with a dark blue ring and a thin black ring: a top research lens for fluorescence and fine detail. It resolves about 0.61 × 0.55 ÷ 1.40 ≈ 0.24 µm, must be used with oil and a 0.17 mm coverslip, and works only 0.13 mm from the glass.</li><li><b>E A 100× / 1.25 Oil 160 / 0.17</b> with a white ring: a basic achromat for a 160 mm student microscope, used for bacteria at 1000×. It resolves about 0.27 µm, but colour fringes and a slightly curved field are normal.</li></ul>",
  "mistakes": [
   "The colour ring only looks nice. It is a standard code: you can tell magnification (and oil or water) at a glance, even upside down on a crowded nosepiece.",
   "0.17 on the barrel is the NA. It is the coverslip thickness in millimetres; NA is the number after the slash beside the magnification.",
   "Apochromat just means expensive. It means corrected for more colours and higher NA, which shows as sharper, cleaner fluorescence and colour images.",
   "Oil objectives can be used dry if you focus carefully. Without oil they lose most of their NA and look hazy; and dry objectives must never get oil on them."
  ],
  "quiz": [
   {
    "q": "In the marking 40× / 0.65, what is 0.65?",
    "c": [
     "Working distance",
     "Numerical aperture",
     "Coverslip thickness",
     "Tube length"
    ],
    "a": 1,
    "why": "The number after the magnification slash is the NA."
   },
   {
    "q": "An objective with a white magnification ring is usually:",
    "c": [
     "100×",
     "10×",
     "40×",
     "4×"
    ],
    "a": 0,
    "why": "ISO 8578 assigns white to 100× and above."
   },
   {
    "q": "What does Plan mean on an objective?",
    "c": [
     "The field is corrected to be flat, sharp to the edges",
     "It needs oil",
     "It is for phase contrast",
     "It has a spring tip"
    ],
    "a": 0,
    "why": "Plan objectives correct field curvature so the whole field focuses at once."
   },
   {
    "q": "The marking ∞ / 0.17 means:",
    "c": [
     "infinite magnification",
     "infinity-corrected design for a 0.17 mm coverslip",
     "NA 0.17",
     "use no coverslip"
    ],
    "a": 1,
    "why": "∞ is the infinity optical design; 0.17 is the coverslip thickness in mm."
   },
   {
    "q": "Which class corrects colour at the most wavelengths?",
    "c": [
     "Achromat",
     "All are equal",
     "Fluorite",
     "Apochromat"
    ],
    "a": 3,
    "why": "Apochromats are corrected for three or four colours, achromats for two."
   }
  ]
 },
 {
  "id": "u2-03",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "intermediate",
  "title": "Eyepieces",
  "idea": "<p>The <b>eyepiece</b> (ocular) is a small magnifier that enlarges the intermediate image made by the objective. Common powers are 10× (by far the most common), 12.5×, 15× and 20×. Higher-power eyepieces make the image bigger but add no detail, so 10× to 15× is normally best.</p><p>Inside each eyepiece is a round opening, the <b>field stop</b>, that forms the sharp edge of the view. Its diameter in millimetres is the <b>field number</b> (FN), printed on the eyepiece as, for example, 10×/20 or WF10×/22. Divide the FN by the objective magnification to get the width of the specimen you see.</p><p><b>WF</b> means <b>widefield</b>, an eyepiece designed for a large field number (about 20 to 22 mm or more). <b>High eyepoint</b> eyepieces (often marked with a pair of glasses symbol) place the viewing spot farther out, about 15 to 20 mm, so people with glasses can see the whole field with glasses on. The <b>eyepoint</b> (exit pupil) is the small bright disc of light just above the eyepiece where your pupil should be.</p><p>A <b>pointer</b> is a thin needle mounted at the field stop so it appears sharp in the view, used to point things out to others. A <b>reticle</b> (also called a <b>graticule</b>) is a glass disc with a printed scale or grid placed at the same plane. It lets you measure, but only after <b>calibration</b>, because the real size of one division depends on which objective you use. You calibrate by viewing a <b>stage micrometer</b>, a slide with a precise scale, usually 1 mm split into 100 divisions of 10 µm.</p><p><b>Interpupillary distance (IPD)</b> is the distance between the centres of your pupils, about 54 to 74 mm in most adults (average about 63 mm). Adjust the eyepieces apart or together until you see a single round field with both eyes. Many heads have an IPD scale; note your number for next time.</p><p>The <b>diopter adjustment</b> corrects for the difference in focus between your two eyes. Method: set the adjustable eyepiece to 0; looking with only the eye over the fixed eyepiece, focus with the microscope's fine focus; then, looking with only the other eye, turn the diopter ring (not the focus knob) until that eye also sees sharply. Both eyes now focus at once, which greatly reduces eye strain.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><circle cx='105' cy='100' r='88' style='fill:var(--soft)' stroke='currentColor' stroke-width='2'/><circle cx='70' cy='60' r='16' fill='none' stroke='currentColor' opacity='0.5'/><circle cx='140' cy='145' r='16' fill='none' stroke='currentColor' opacity='0.5'/><circle cx='150' cy='55' r='16' fill='none' stroke='currentColor' opacity='0.5'/><line x1='45' y1='100' x2='165' y2='100' stroke='currentColor'/><g stroke='currentColor'><line x1='45' y1='92' x2='45' y2='108'/><line x1='57' y1='96' x2='57' y2='104'/><line x1='69' y1='96' x2='69' y2='104'/><line x1='81' y1='96' x2='81' y2='104'/><line x1='93' y1='96' x2='93' y2='104'/><line x1='105' y1='92' x2='105' y2='108'/><line x1='117' y1='96' x2='117' y2='104'/><line x1='129' y1='96' x2='129' y2='104'/><line x1='141' y1='96' x2='141' y2='104'/><line x1='153' y1='96' x2='153' y2='104'/><line x1='165' y1='92' x2='165' y2='108'/></g><polygon points='193,128 125,126 125,130' style='fill:var(--acc)'/><g font-size='12' fill='currentColor'><text x='208' y='40'>field stop edge</text><text x='208' y='56'>(diameter = FN)</text><text x='208' y='104'>reticle scale</text><text x='208' y='132'>pointer</text></g><g stroke='currentColor' opacity='0.5'><line x1='205' y1='44' x2='175' y2='50'/><line x1='205' y1='100' x2='168' y2='100'/></g></svg>",
   "caption": "View through an eyepiece fitted with a reticle scale and a pointer. Both lie at the field stop, so they stay sharp over the specimen; the scale must be calibrated for each objective."
  },
  "example": "<p><b>Calibrating a reticle.</b> At 40× you line up the reticle with a stage micrometer (10 µm per division) and find that 25 reticle divisions exactly cover 6 micrometer divisions, which is 60 µm. One reticle division at 40× is 60 ÷ 25 = 2.4 µm. A red blood cell that spans 3 divisions is 3 × 2.4 = 7.2 µm across.</p><p>At 10× each division is four times larger, 9.6 µm, so an onion cell 26 divisions long is about 250 µm. Write a small table of µm per division for each objective and keep it with the microscope.</p>",
  "mistakes": [
   "A 20× eyepiece shows more than a 10×. It shows the same detail bigger and usually a smaller, dimmer area.",
   "A reticle division is always the same size. Its real size depends on the objective, so you must calibrate each one.",
   "Use the focus knob to fix a blurry second eye. That spoils focus for the first eye; use the diopter ring instead.",
   "You must take glasses off. With high eyepoint eyepieces you can keep them on; glasses are needed if you have astigmatism (uneven eye curvature), which the diopter cannot correct."
  ],
  "quiz": [
   {
    "q": "What does the field number on an eyepiece tell you?",
    "c": [
     "Its magnification",
     "The diameter of its field stop in mm",
     "The NA",
     "The year it was made"
    ],
    "a": 1,
    "why": "FN is the field stop diameter; FN ÷ objective magnification gives the field of view."
   },
   {
    "q": "What is a stage micrometer used for?",
    "c": [
     "Focusing",
     "Measuring light",
     "Cleaning lenses",
     "Calibrating an eyepiece reticle"
    ],
    "a": 3,
    "why": "Its known scale (often 10 µm divisions) lets you find the true size of reticle divisions."
   },
   {
    "q": "If 20 reticle divisions equal 50 µm at 40×, one division is:",
    "c": [
     "0.4 µm",
     "1000 µm",
     "25 µm",
     "2.5 µm"
    ],
    "a": 3,
    "why": "50 ÷ 20 = 2.5 µm per division."
   },
   {
    "q": "How do you correct a difference in focus between your two eyes?",
    "c": [
     "Turn the coarse knob",
     "Turn the diopter adjustment ring",
     "Move the condenser",
     "Change the objective"
    ],
    "a": 1,
    "why": "The diopter ring sets the second eyepiece's focus independently."
   },
   {
    "q": "High eyepoint eyepieces are designed for:",
    "c": [
     "people wearing glasses",
     "higher magnification",
     "darkfield",
     "cameras only"
    ],
    "a": 0,
    "why": "They place the exit pupil farther out so the whole field is visible through glasses."
   }
  ]
 },
 {
  "id": "u2-04",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "beginner",
  "title": "The stage and moving the slide",
  "idea": "<p>The <b>stage</b> is the flat platform that holds the slide over a hole where light comes up. A basic stage uses two springy metal <b>stage clips</b> to hold the slide, and you push the slide by hand. That works at low power, but at 400× a tiny nudge of your finger moves the view by a whole field.</p><p>A <b>mechanical stage</b> holds the slide in a spring-loaded holder and moves it with two knobs: one for left-right (the X axis) and one for forward-back (the Y axis). The knobs are usually stacked on one shaft hanging below the stage on the right, so you can steer with one hand while focusing with the other. Moves of a few micrometres become easy.</p><p>Many mechanical stages have <b>vernier scales</b> on both axes. A vernier is a pair of rulers that lets you read positions to 0.1 mm. The main scale is in millimetres. The small sliding vernier scale has 10 divisions spread over 9 mm. Read the main-scale millimetre just before the vernier's zero, then find which vernier line lines up exactly with any main-scale line: that number gives the tenths. Writing down X and Y lets you or anyone else return to the same cell later.</p><p><b>The image moves the opposite way.</b> A compound microscope's image is rotated 180°: upside down and left-right reversed. Move the slide to the left and the image moves to the right; move it away from you and the image moves toward you. A printed letter e looks like an upside-down e. Your hands learn this within minutes. (Stereo microscopes use prisms to show an upright image, so there it moves the same way.)</p><p>Other stages: <b>rotating stages</b> on polarizing microscopes turn the specimen, marked in degrees; <b>motorized stages</b> on research microscopes move by computer, repeat positions to about 1 µm or better, and can photograph a whole slide tile by tile. Inverted microscopes (objectives below the stage) hold culture dishes instead of slides.</p><p>Systematic searching: to count cells or check a whole smear, move in a <b>raster</b> (a back-and-forth pattern like mowing a lawn), stepping one field width each time so you neither miss nor double-count areas.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><text x='20' y='26' font-size='12' fill='currentColor'>main scale (mm)</text><line x1='20' y1='80' x2='290' y2='80' stroke='currentColor'/><g stroke='currentColor'><line x1='20' y1='62' x2='20' y2='80'/><line x1='40' y1='70' x2='40' y2='80'/><line x1='60' y1='70' x2='60' y2='80'/><line x1='80' y1='70' x2='80' y2='80'/><line x1='100' y1='70' x2='100' y2='80'/><line x1='120' y1='62' x2='120' y2='80'/><line x1='140' y1='70' x2='140' y2='80'/><line x1='180' y1='70' x2='180' y2='80'/><line x1='200' y1='70' x2='200' y2='80'/><line x1='220' y1='62' x2='220' y2='80'/><line x1='240' y1='70' x2='240' y2='80'/><line x1='260' y1='70' x2='260' y2='80'/><line x1='280' y1='70' x2='280' y2='80'/></g><line x1='160' y1='66' x2='160' y2='80' style='stroke:var(--acc)' stroke-width='3'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='20' y='56'>20</text><text x='120' y='56'>25</text><text x='220' y='56'>30</text></g><rect x='82' y='80' width='194' height='30' style='fill:var(--soft)' stroke='currentColor'/><g stroke='currentColor'><line x1='88' y1='80' x2='88' y2='96'/><line x1='106' y1='80' x2='106' y2='90'/><line x1='124' y1='80' x2='124' y2='90'/><line x1='142' y1='80' x2='142' y2='90'/><line x1='178' y1='80' x2='178' y2='96'/><line x1='196' y1='80' x2='196' y2='90'/><line x1='214' y1='80' x2='214' y2='90'/><line x1='232' y1='80' x2='232' y2='90'/><line x1='250' y1='80' x2='250' y2='90'/><line x1='268' y1='80' x2='268' y2='96'/></g><line x1='160' y1='80' x2='160' y2='94' style='stroke:var(--acc)' stroke-width='3'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='88' y='107'>0</text><text x='178' y='107'>5</text><text x='268' y='107'>10</text></g><text x='20' y='104' font-size='12' fill='currentColor'>vernier</text><text x='160' y='140' font-size='12' fill='currentColor' text-anchor='middle'>zero is past 23 mm; vernier line 4 lines up</text><text x='160' y='162' font-size='13' fill='currentColor' text-anchor='middle'>reading = 23.4 mm</text></svg>",
   "caption": "Reading a stage vernier. The vernier zero sits just past 23 on the main scale, and vernier line 4 lines up exactly with a main-scale line, so the reading is 23.4 mm."
  },
  "example": "<p>You find a dividing cell in an onion root tip at X = 23.4 mm and Y = 11.8 mm. You write it down, remove the slide to show a classmate, then replace it and dial back to 23.4 and 11.8. At 100× (field 2 mm) the cell is back in view; you centre it and switch to 400×.</p><p>Centring an object: a cell appears near the top left edge of the view. Because the image moves opposite to the slide, the simple rule is: move the slide toward where the object appears. Push the slide away from you and to the left (or turn the stage knobs that way), and the image of the cell glides down and to the right, into the centre.</p>",
  "mistakes": [
   "Moving the slide left moves the image left. In a compound microscope the image moves the opposite way because it is rotated 180°.",
   "Vernier scales are only for experts. They take one minute to learn and let you return to any spot within 0.1 mm.",
   "Stage clips are fine for high power. At 400× and above, hand-pushing is too coarse; use a mechanical stage.",
   "The stage knobs focus the image. Stage knobs move the slide sideways; only the focus knobs move it up and down."
  ],
  "quiz": [
   {
    "q": "In a compound microscope, if you move the slide to the right, the image moves:",
    "c": [
     "right",
     "up",
     "left",
     "not at all"
    ],
    "a": 2,
    "why": "The image is rotated 180°, so its motion is reversed."
   },
   {
    "q": "What do the two mechanical stage knobs do?",
    "c": [
     "Move the slide left-right and forward-back",
     "Coarse and fine focus",
     "Open and close the iris",
     "Change objectives"
    ],
    "a": 0,
    "why": "They drive the slide holder along the X and Y axes."
   },
   {
    "q": "A vernier lets you read positions to about:",
    "c": [
     "0.1 mm",
     "1 mm",
     "1 cm",
     "1 nm"
    ],
    "a": 0,
    "why": "A standard 10-division vernier reads to tenths of a millimetre."
   },
   {
    "q": "Vernier zero is just past 17 mm and vernier line 6 lines up. The reading is:",
    "c": [
     "17.06 mm",
     "16.7 mm",
     "17.6 mm",
     "23 mm"
    ],
    "a": 2,
    "why": "Main-scale millimetre (17) plus the aligned vernier line in tenths (0.6) gives 17.6 mm."
   },
   {
    "q": "Why scan a smear in a back-and-forth raster pattern?",
    "c": [
     "It is faster to focus",
     "It keeps the lamp cool",
     "To cover every area once without missing or double-counting",
     "It improves resolution"
    ],
    "a": 2,
    "why": "Stepping one field width per pass covers the area systematically."
   }
  ]
 },
 {
  "id": "u2-05",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "intermediate",
  "title": "Light source, condenser, iris and Köhler illumination",
  "idea": "<p><b>Light sources.</b> Most new microscopes use a white <b>LED</b> (light-emitting diode): cool, efficient, colour stays the same when dimmed, and life of 20,000 hours or more. Older ones use a <b>halogen</b> bulb, typically 6 or 12 V and 20 to 100 W: very bright and smooth, but hot, with a few thousand hours of life, and its colour turns yellow when dimmed. Halogen is about 3200 K at full power (K, kelvin, here measures how bluish or yellowish white light is), so a blue daylight filter is often used for photos.</p><p><b>The condenser</b> is a lens group under the stage that gathers the light and focuses it onto the specimen as a cone. The common <b>Abbe condenser</b> has a rated NA of 1.25, but without oil between it and the slide it can deliver only about 0.9 to 0.95. Better <b>achromatic-aplanatic</b> condensers correct colour and spherical faults for top-quality work. The condenser normally sits near the top of its travel, a millimetre or two below the slide, and has two small screws to centre it.</p><p><b>The aperture iris diaphragm</b> in the condenser sets the angle of the light cone. Wide open, it gives the most resolution and light but low contrast and more glare. Closed down, it gives more contrast and depth of field, but resolution drops and dark fringes appear around edges. A common setting is about 70 to 80% of the objective's NA. You can check by removing an eyepiece and looking down the tube: you see the bright circle of the objective's back lens, and the iris edges should just intrude into it. Reset it for every objective.</p><p><b>The field diaphragm</b> in the base sets how wide an area is lit. Open it only just past the edge of the field of view.</p><p><b>Köhler illumination</b>, devised by August Köhler at Zeiss in 1893, is the standard way to set up the light. It gives an evenly lit field with no image of the lamp filament, and puts the field and aperture controls where they work properly. Steps:</p><ul><li>1. Focus a specimen with the 10× objective.</li><li>2. Close the field diaphragm until you see its many-sided edge.</li><li>3. Raise or lower the condenser until that edge is sharp.</li><li>4. Centre the bright polygon with the condenser centring screws.</li><li>5. Open the field diaphragm until its edge just disappears beyond the view.</li><li>6. Set the aperture iris to about 70 to 80% of the objective's NA.</li><li>7. Repeat steps 2, 5 and 6 whenever you change objective. Adjust brightness only with the dimmer.</li></ul>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><line x1='10' y1='100' x2='310' y2='100' stroke='currentColor' stroke-dasharray='4 4' opacity='0.5'/><polygon points='20,100 55,72 55,128' style='fill:var(--acc)' opacity='0.2'/><polygon points='55,72 165,78 195,100 165,122 55,128' style='fill:var(--acc)' opacity='0.2'/><polygon points='195,100 230,80 230,120' style='fill:var(--acc)' opacity='0.2'/><circle cx='20' cy='100' r='9' style='fill:var(--acc)'/><ellipse cx='55' cy='100' rx='6' ry='30' style='fill:var(--soft)' stroke='currentColor'/><line x1='90' y1='70' x2='90' y2='88' stroke='currentColor' stroke-width='3'/><line x1='90' y1='112' x2='90' y2='130' stroke='currentColor' stroke-width='3'/><line x1='140' y1='64' x2='140' y2='80' stroke='currentColor' stroke-width='3'/><line x1='140' y1='120' x2='140' y2='136' stroke='currentColor' stroke-width='3'/><ellipse cx='165' cy='100' rx='7' ry='26' style='fill:var(--soft)' stroke='currentColor'/><line x1='195' y1='78' x2='195' y2='122' style='stroke:var(--acc2)' stroke-width='4'/><ellipse cx='230' cy='100' rx='6' ry='22' style='fill:var(--soft)' stroke='currentColor'/><ellipse cx='295' cy='100' rx='12' ry='8' fill='none' stroke='currentColor'/><line x1='236' y1='100' x2='282' y2='100' stroke='currentColor'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='55' y='50'>collector</text><text x='140' y='34'>aperture iris</text><text x='195' y='52'>specimen</text><text x='295' y='80'>eye</text><text x='90' y='164'>field diaphragm</text><text x='230' y='164'>objective</text><text x='20' y='184'>lamp</text><text x='165' y='184'>condenser</text></g></svg>",
   "caption": "The illumination path (drawn sideways). Lamp light passes the collector lens and field diaphragm, then the condenser's aperture iris and condenser lens, which focus it onto the specimen before the objective."
  },
  "example": "<p>You are using a 40× / 0.65 objective. Setting the condenser iris to 75% of 0.65 gives an illumination NA of about 0.49. You see crisp cell walls with good contrast. Opening it fully (to about 0.9) makes the image brighter but flatter and hazier; closing it to about 0.2 makes edges dark and dramatic but surrounded by fringes, and the finest details vanish because resolution now follows (0.65 + 0.2) ÷ 2 rather than the full 0.65.</p><p>When you switch to the 100× / 1.25 oil lens, re-open the iris to about 0.9 or more (the maximum a dry condenser can give), close the field diaphragm to the smaller field, and turn up the dimmer.</p>",
  "mistakes": [
   "Lowering the condenser is the way to dim the light. Lowering it ruins Köhler setup and resolution; use the dimmer.",
   "The iris should always be fully open or fully closed. It should be set to roughly 70 to 80% of each objective's NA, and changed with the objective.",
   "Köhler illumination is only for research microscopes. Any microscope with a field diaphragm and a focusable condenser can be set up this way in about a minute.",
   "You only need to set up Köhler once. Field and aperture settings must be adjusted every time you change objective."
  ],
  "quiz": [
   {
    "q": "What does Köhler illumination achieve?",
    "c": [
     "Higher magnification",
     "Colour images",
     "Even lighting with no lamp-filament image and properly working diaphragms",
     "Darkfield"
    ],
    "a": 2,
    "why": "Köhler gives uniform illumination and correct placement of field and aperture planes."
   },
   {
    "q": "In Köhler set-up, what do you do right after closing the field diaphragm?",
    "c": [
     "Turn the lamp off",
     "Change to 100×",
     "Close the iris",
     "Raise or lower the condenser until its edge is sharp"
    ],
    "a": 3,
    "why": "Focusing the condenser on the field diaphragm image is the key step."
   },
   {
    "q": "A good starting setting for the aperture iris is about:",
    "c": [
     "10% of the objective NA",
     "fully closed",
     "200% of the objective NA",
     "70 to 80% of the objective NA"
    ],
    "a": 3,
    "why": "This balances resolution against contrast for most specimens."
   },
   {
    "q": "Why does a halogen lamp look yellower when dimmed?",
    "c": [
     "The glass changes",
     "The condenser moves",
     "The LED fails",
     "Its colour temperature drops as the filament cools"
    ],
    "a": 3,
    "why": "A cooler filament emits redder light; LEDs avoid this."
   },
   {
    "q": "Who devised this illumination method, and when?",
    "c": [
     "Ernst Abbe, 1873",
     "Ernst Ruska, 1931",
     "Frits Zernike, 1934",
     "August Köhler, 1893"
    ],
    "a": 3,
    "why": "August Köhler published the method in 1893 while at Zeiss."
   }
  ]
 },
 {
  "id": "u2-06",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "beginner",
  "title": "Focus mechanics",
  "idea": "<p>Focusing moves the stage up or down (on some models, the objective) to bring the specimen into the objective's thin focal plane. Two knobs share the job, usually on one shaft on both sides of the microscope.</p><p>The <b>coarse focus knob</b> (large) moves the stage quickly, many millimetres per turn. Use it only at low power (4× and 10×) to get roughly into focus. The <b>fine focus knob</b> (small) moves it slowly, for example 0.3 mm per full turn with small marks worth 2.5 µm each on the Olympus CX43. Use it for final sharpness at every power, and only it at 40× and 100×.</p><p><b>Why never use coarse focus at high power?</b> A 40× objective works about 0.6 mm from the slide and a 100× about 0.15 mm, while its in-focus slice is under 1 µm thick. A small twist of the coarse knob moves the stage far more than that, so you will either jump straight past focus or drive the lens into the slide, cracking the coverslip or scratching the front lens.</p><p>The <b>tension adjustment</b> (a ring next to the coarse knob) sets how stiff the coarse knob turns. If the stage slowly sinks out of focus on its own, the tension is too loose; tighten it a little.</p><p>The <b>stage stop</b> (also called the <b>rack stop</b> or upper limit stop) is a screw or lever that stops the stage from rising above a set height. Once set correctly, by focusing on a slide with the highest-power lens and locking the stop there, it prevents crashing a lens into a slide even if you turn the coarse knob too far. Some microscopes have a <b>pre-focusing lever</b> that does the same.</p><p><b>The safe focusing routine:</b> start with the lowest-power objective; while watching from the side (not through the eyepiece), raise the stage with the coarse knob until the slide is close to the lens; then look through the eyepiece and focus by moving the slide and lens <b>apart</b>. That way you can never crash while looking. Then switch to higher power (parfocal lenses stay nearly in focus) and use only the fine knob.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 210' xmlns='http://www.w3.org/2000/svg'><rect x='130' y='8' width='50' height='70' style='fill:var(--soft)' stroke='currentColor'/><polygon points='133,78 177,78 166,100 144,100' style='fill:var(--soft)' stroke='currentColor'/><line x1='60' y1='112' x2='260' y2='112' style='stroke:var(--acc)' stroke-dasharray='6 4' stroke-width='2'/><text x='186' y='106' font-size='12' fill='currentColor'>stage stop height</text><rect x='70' y='128' width='180' height='6' style='fill:var(--soft)' stroke='currentColor'/><rect x='60' y='134' width='200' height='12' style='fill:var(--soft)' stroke='currentColor' opacity='0.7'/><line x1='40' y1='150' x2='40' y2='116' stroke='currentColor' stroke-width='2'/><polygon points='34,118 46,118 40,108' fill='currentColor'/><line x1='285' y1='112' x2='285' y2='146' stroke='currentColor' stroke-width='2'/><polygon points='279,144 291,144 285,154' fill='currentColor'/><g font-size='12' fill='currentColor'><text x='10' y='172'>1. raise stage, watching from the side</text><text x='10' y='190'>2. look in; focus by moving them apart</text><text x='10' y='206'>3. at 40× and 100× use fine focus only</text></g></svg>",
   "caption": "The safe routine: raise the stage while watching from the side (left arrow), then focus while moving the slide away from the lens (right arrow). The stage stop keeps it from rising into the objective."
  },
  "example": "<p>A 40× objective has a working distance of about 0.6 mm and a depth of field of about 1 µm. If one turn of the fine knob moves the stage 0.3 mm, then one small 2.5 µm division is already more than twice the in-focus slice. A quarter turn (75 µm) sweeps through a whole onion skin layer. A quarter turn of the coarse knob, which may move several millimetres, would crash the lens several times over. This is why the rule at high power is fine focus only, and slowly.</p>",
  "mistakes": [
   "Turn the coarse knob toward the slide while looking through the eyepiece. If you overshoot, the lens hits the slide; move toward the slide only while watching from the side.",
   "If the image will not focus at 40×, turn the coarse knob harder. Check the slide is right side up, the coverslip is not too thick, and the lens is clean; forcing breaks things.",
   "A stage that drifts down means the microscope is broken. Usually the coarse focus tension is too loose and only needs tightening.",
   "The stage stop is unnecessary for careful users. It protects lenses from any slip; set it once and leave it."
  ],
  "quiz": [
   {
    "q": "Which knob should you use at 100×?",
    "c": [
     "Coarse focus",
     "Stage X knob",
     "Fine focus only",
     "Condenser knob"
    ],
    "a": 2,
    "why": "At high power the focus slice and working distance are tiny; only the fine knob is precise enough."
   },
   {
    "q": "What does the stage stop do?",
    "c": [
     "Limits how high the stage can rise, preventing crashes",
     "Locks the slide in place",
     "Stops the lamp",
     "Holds the condenser"
    ],
    "a": 0,
    "why": "It sets a maximum stage height so the slide cannot be driven into the objective."
   },
   {
    "q": "While looking through the eyepiece you should focus by:",
    "c": [
     "moving slide and lens closer",
     "closing the iris",
     "using only the stage knobs",
     "moving slide and lens apart"
    ],
    "a": 3,
    "why": "Moving them apart while looking means you can never crash into the slide."
   },
   {
    "q": "Your stage slowly drifts down by itself. The likely fix is:",
    "c": [
     "tighten the coarse focus tension ring",
     "replace the lamp",
     "open the iris",
     "clean the eyepiece"
    ],
    "a": 0,
    "why": "Loose tension lets the stage's weight turn the coarse mechanism."
   },
   {
    "q": "On the Olympus CX43, one fine-focus division is worth:",
    "c": [
     "25 µm",
     "2.5 mm",
     "2.5 µm",
     "0.25 nm"
    ],
    "a": 2,
    "why": "Its fine focus moves 0.3 mm per turn with 2.5 µm per division."
   }
  ]
 },
 {
  "id": "u2-07",
  "unit": 2,
  "unitName": "Parts of the compound microscope",
  "level": "beginner",
  "title": "Care of the parts",
  "idea": "<p>A good microscope can last 50 years or more if treated well. Most damage comes from drops, dust, oil and fingers.</p><p><b>Carrying.</b> Always use two hands: one firmly around the <b>arm</b>, the other flat under the <b>base</b>. Keep it upright so eyepieces cannot slide out (many just sit in their tubes). Set it down gently, away from the table edge, with the cord where nobody can catch it.</p><p><b>Covering and storing.</b> Put the dust cover on when not in use. Before storing: turn the dimmer down, switch off, swing the lowest-power objective into place, lower the stage, remove the slide and wrap the cord loosely. Keep it in a dry place. In warm, damp rooms (humidity above roughly 60 to 70%) fungus can grow on lens surfaces and etch the glass permanently.</p><p><b>Never touch glass surfaces.</b> Skin oil and salt smear the image and can damage coatings. If a lens is dirty:</p><ul><li>First blow loose dust off with a rubber <b>bulb blower</b> (not your breath, which adds moisture and spit).</li><li>Then use <b>lens paper</b> (soft, lint-free tissue made for optics), lightly dampened with a little lens cleaning fluid recommended by the maker.</li><li>Wipe gently in a spiral from the centre outward, then dry with a fresh piece.</li><li>Never use paper towels, tissues, clothing or cotton wool: their fibres and dust scratch coatings.</li></ul><p><b>Oil.</b> After using a 100× oil objective, always wipe the oil off its tip with lens paper, then with a touch of cleaner. Oil left on can creep into the lens or harden. Never let oil touch a dry 40× objective; if it does, clean it immediately. Swing the 40× around the other way when moving between 10× and 100× oil, so it does not pass through the oil drop.</p><p><b>Never take objectives apart.</b> Their elements are aligned at the factory to fractions of a micrometre. Only qualified service technicians should open them.</p><p><b>Finding where dirt is.</b> If you see a spot in the view, rotate the eyepiece: if the spot turns too, it is on the eyepiece. If not, move the slide: if the spot moves, it is on the slide. If not, change objectives: if it disappears, it is on that objective. If it is still there, it is on the condenser, filter or camera.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><g font-size='12' fill='currentColor'><rect x='10' y='8' width='170' height='42' fill='none' stroke='currentColor'/><text x='18' y='25'>rotate the eyepiece:</text><text x='18' y='42'>spot rotates too?</text><rect x='210' y='14' width='100' height='30' style='fill:var(--soft)' stroke='currentColor'/><text x='218' y='34'>on eyepiece</text><rect x='10' y='60' width='170' height='42' fill='none' stroke='currentColor'/><text x='18' y='77'>else move the slide:</text><text x='18' y='94'>spot moves too?</text><rect x='210' y='66' width='100' height='30' style='fill:var(--soft)' stroke='currentColor'/><text x='218' y='86'>on slide</text><rect x='10' y='112' width='170' height='42' fill='none' stroke='currentColor'/><text x='18' y='129'>else change objective:</text><text x='18' y='146'>spot disappears?</text><rect x='210' y='118' width='100' height='30' style='fill:var(--soft)' stroke='currentColor'/><text x='218' y='138'>on objective</text><text x='18' y='184'>still there: condenser, filter or camera</text></g><g stroke='currentColor'><line x1='180' y1='29' x2='206' y2='29'/><line x1='180' y1='81' x2='206' y2='81'/><line x1='180' y1='133' x2='206' y2='133'/></g><polygon points='206,25 206,33 210,29' style='fill:var(--acc)'/><polygon points='206,77 206,85 210,81' style='fill:var(--acc)'/><polygon points='206,129 206,137 210,133' style='fill:var(--acc)'/></svg>",
   "caption": "A quick test to find which part a dirt spot is on: turn the eyepiece, then move the slide, then change the objective."
  },
  "example": "<p>A student sees a dark smudge that stays in the same spot at every power. Rotating the right eyepiece makes the smudge rotate, so it is on that eyepiece. A puff from a bulb blower does not remove it, so they put one drop of lens cleaner on lens paper and wipe the top lens in a spiral from the centre outward. The smudge is gone in 20 seconds. Wiping with a shirt sleeve instead would have pressed grit into the coating and left fine permanent scratches.</p>",
  "mistakes": [
   "Carry it by the arm with one hand. Use two hands, arm and base; a dropped microscope is usually ruined.",
   "A paper towel is fine for lenses. Wood fibres and dust in paper towels scratch optical coatings; use lens paper only.",
   "Leave the oil on the 100× for next time. Oil should be wiped off after each session or it can harden and seep into the lens.",
   "Breathe on the lens to clean it. Breath adds moisture and saliva droplets; use a bulb blower and lens fluid."
  ],
  "quiz": [
   {
    "q": "How should you carry a microscope?",
    "c": [
     "By the eyepieces",
     "By the stage",
     "With one hand on the arm and one under the base",
     "Upside down"
    ],
    "a": 2,
    "why": "Arm and base give a secure two-hand grip and keep it upright."
   },
   {
    "q": "What should you clean lenses with?",
    "c": [
     "Paper towel",
     "Lens paper, after blowing off dust",
     "Your shirt",
     "Cotton wool and water"
    ],
    "a": 1,
    "why": "Remove loose grit first, then wipe gently with lens paper and approved fluid."
   },
   {
    "q": "A spot moves when you move the slide. Where is the dirt?",
    "c": [
     "On the eyepiece",
     "On the slide",
     "On the objective",
     "On the lamp"
    ],
    "a": 1,
    "why": "Only something on the slide moves with the slide."
   },
   {
    "q": "Which objective should be in place when you put the microscope away?",
    "c": [
     "The lowest power",
     "40×",
     "100× oil",
     "It does not matter"
    ],
    "a": 0,
    "why": "The lowest-power objective has the most clearance and is least likely to be damaged."
   },
   {
    "q": "Why keep microscopes in a dry place?",
    "c": [
     "To keep them warm",
     "Dry air magnifies more",
     "Fungus can grow on lenses in damp air and etch the glass",
     "To stop the lamp burning out"
    ],
    "a": 2,
    "why": "High humidity lets fungus grow on optical surfaces, causing permanent damage."
   }
  ]
 },
 {
  "id": "u4-01",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "intermediate",
  "title": "Fixed objectives: steps, not zoom",
  "idea": "<p>A compound microscope does not zoom smoothly. It changes magnification in <b>steps</b> by swapping whole lenses: you turn the <b>nosepiece</b> (turret) and a different <b>objective</b> clicks into place. A typical teaching set is 4×, 10×, 40× and 100× oil; research stands carry 5 to 7, for example 4×, 10×, 20×, 40×, 60× oil and 100× oil.</p><p>Why steps instead of zoom? Each objective is a separate, carefully designed lens with up to 15 or more glass elements, built for one magnification, one numerical aperture (NA, how wide a cone of light it collects), one working distance and one coverslip thickness. To reach high NA, the front lens must sit very close to the specimen and its shape must match exactly that one job. A lens that changed its magnification by moving parts could not keep such a wide light cone and such fine correction across its whole range.</p><p>Notice how NA climbs with each step: about 0.10 at 4×, 0.25 at 10×, 0.40 to 0.50 at 20×, 0.65 to 0.95 at 40×, and 1.25 to 1.45 at 60× to 100× oil. So each step up is not just bigger, it resolves finer detail too. That is the real reason to change objectives.</p><p>The turret makes switching fast and safe. A spring-loaded <b>detent</b> (click stop) lines each lens up on the optical axis. Because the objectives are <b>parfocal</b> (built to stay nearly in focus when swapped) and <b>parcentred</b> (aimed at the same centre spot), the object you centred at 10× is still there, nearly sharp, at 40×.</p><p>A few research microscopes add a small in-between step with a <b>magnification changer</b> (for example 1×, 1.5× or 2× lenses in the body), which multiplies the objective's power without changing its NA. That extra magnification is useful for cameras, but it is still empty if it pushes past about 1000 × NA.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><circle cx='100' cy='100' r='82' style='fill:var(--soft)' stroke='currentColor'/><circle cx='100' cy='100' r='6' fill='currentColor'/><circle cx='100' cy='48' r='20' fill='none' stroke='currentColor'/><circle cx='152' cy='100' r='20' fill='none' stroke='currentColor'/><circle cx='100' cy='152' r='22' style='fill:var(--acc)' opacity='0.8' stroke='currentColor'/><circle cx='48' cy='100' r='20' fill='none' stroke='currentColor'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='100' y='52'>4×</text><text x='152' y='104'>10×</text><text x='100' y='156'>40×</text><text x='48' y='104'>100×</text></g><line x1='124' y1='160' x2='196' y2='172' stroke='currentColor' opacity='0.6'/><g font-size='12' fill='currentColor'><text x='200' y='176'>in use (on axis)</text><text x='200' y='40'>NA by step:</text><text x='200' y='60'>4×: 0.10</text><text x='200' y='78'>10×: 0.25</text><text x='200' y='96'>40×: 0.65</text><text x='200' y='114'>100× oil: 1.25</text></g></svg>",
   "caption": "A nosepiece seen from below holds a fixed set of objectives. Turning it clicks a new lens onto the optical axis, changing magnification and NA together, in steps."
  },
  "example": "<p>Looking at a blood smear: at 10× / 0.25 (100× total) you see thousands of red cells and can find a good thin area, but each cell is a tiny disc and resolution is about 1.3 µm. Click to 40× / 0.65 (400×): cells are 3 mm wide in the view and resolution improves to about 0.5 µm, enough to see the paler centres. Click to 100× / 1.25 oil (1000×): resolution about 0.27 µm, so you can see the lobes of a white cell's nucleus and the fine granules inside it. Each click is a step up in both size and real detail.</p>",
  "mistakes": [
   "Microscope objectives should zoom like a camera. A zooming objective could not keep the very high NA and fine corrections that fixed objectives achieve, so steps give far better detail.",
   "Changing objectives only changes size. Each step also raises the NA, which is what improves resolution.",
   "A 1.5× magnification changer adds detail. It enlarges the image but leaves NA unchanged, so it adds no resolution.",
   "All objectives on a turret can be used the same way. Oil objectives need oil and dry ones must stay dry; each has its own working distance."
  ],
  "quiz": [
   {
    "q": "Why do compound microscopes use a turret of fixed objectives?",
    "c": [
     "Each fixed lens can be optimized for high NA and correction at one magnification",
     "Zoom lenses are illegal",
     "Turrets are cheaper than one lens",
     "To allow darkfield"
    ],
    "a": 0,
    "why": "Fixed designs reach much higher NA and better correction than any zoom could."
   },
   {
    "q": "What else rises when you step from 10× to 40×?",
    "c": [
     "Working distance",
     "Numerical aperture",
     "Field of view",
     "Depth of field"
    ],
    "a": 1,
    "why": "NA goes from about 0.25 to 0.65, improving resolution; working distance, field and depth all shrink."
   },
   {
    "q": "What is a detent on a nosepiece?",
    "c": [
     "A filter",
     "A click stop that lines each objective up on the axis",
     "A coverslip",
     "An oil reservoir"
    ],
    "a": 1,
    "why": "The detent locates each objective precisely in the light path."
   },
   {
    "q": "A 1.5× magnification changer on a 40×/0.65 objective gives:",
    "c": [
     "higher NA",
     "more resolution",
     "60× total from the objective stage with the same NA",
     "darkfield"
    ],
    "a": 2,
    "why": "It multiplies magnification (40 × 1.5 = 60) but NA stays 0.65."
   }
  ]
 },
 {
  "id": "u4-02",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "intermediate",
  "title": "Optical zoom",
  "idea": "<p><b>Optical zoom</b> changes magnification smoothly by moving lenses inside the instrument. It is the standard on <b>stereo microscopes</b> (also called dissecting microscopes), which give a 3D view of whole objects like insects, leaves, rocks and circuit boards at low power.</p><p>A stereo microscope sends a separate image to each eye from slightly different angles, about 10 to 16 degrees apart, just as your two eyes see the world from slightly different positions. That difference creates the sense of depth. There are two designs: <b>Greenough</b>, with two small separate objectives tilted toward each other (simple and affordable), and <b>common main objective (CMO)</b>, with one large objective shared by two parallel paths (better for cameras and accessories).</p><p>Inside the body, a <b>zoom</b> mechanism slides two groups of lenses along the axis, driven by a cam (a shaped track) turned by the zoom knob. Moving them changes the combined focal length, and so the magnification, while the image stays in the same place.</p><p>The <b>zoom ratio</b> is the highest zoom setting divided by the lowest. A common teaching model zooms 0.7× to 4.5×, a 6.4 : 1 ratio. With 10× eyepieces that gives 7× to 45× total. Research models go much further: the Nikon SMZ25 zooms 0.63× to 15.75×, a 25 : 1 ratio.</p><p>Total magnification = auxiliary objective × zoom setting × eyepiece. A 0.5× auxiliary lens halves the magnification (3.5× to 22.5× on the model above) and roughly doubles the working distance; a 2× lens doubles magnification and roughly halves it. Working distance on stereo microscopes is large, often around 60 to 110 mm with a 1× objective, so there is room for tools and hands.</p><p><b>Parfocal zoom</b> (constant focus) means the image stays sharp from one end of the zoom to the other, if set up correctly: zoom to maximum, focus, then zoom out. If the eyepiece diopters are wrong, focus drifts as you zoom.</p><p>The catch is NA. Stereo microscopes have small numerical apertures: a typical teaching model has well under 0.1, resolving about 5 to 10 µm; the SMZ25 reaches NA 0.156 with its 1× objective and 0.312 with its 2× objective, which works out to about 1 µm. That is why stereo microscopes are for whole objects and surfaces, and compound microscopes for cells.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><text x='160' y='26' font-size='12' fill='currentColor' text-anchor='middle'>zoom knob slides two lens groups</text><rect x='20' y='62' width='280' height='70' rx='8' fill='none' stroke='currentColor'/><line x1='20' y1='97' x2='300' y2='97' stroke='currentColor' stroke-dasharray='4 4' opacity='0.5'/><ellipse cx='40' cy='97' rx='6' ry='28' style='fill:var(--soft)' stroke='currentColor'/><ellipse cx='110' cy='97' rx='6' ry='24' style='fill:var(--acc)' opacity='0.7' stroke='currentColor'/><ellipse cx='200' cy='97' rx='6' ry='24' style='fill:var(--acc2)' opacity='0.7' stroke='currentColor'/><ellipse cx='280' cy='97' rx='6' ry='28' style='fill:var(--soft)' stroke='currentColor'/><g stroke='currentColor' stroke-width='2'><line x1='86' y1='146' x2='134' y2='146'/><line x1='176' y1='146' x2='224' y2='146'/></g><g fill='currentColor'><polygon points='86,141 86,151 78,146'/><polygon points='134,141 134,151 142,146'/><polygon points='176,141 176,151 168,146'/><polygon points='224,141 224,151 232,146'/></g><text x='160' y='170' font-size='12' fill='currentColor' text-anchor='middle'>moving groups (fixed lenses at each end)</text><text x='160' y='192' font-size='13' fill='currentColor' text-anchor='middle'>0.7× to 4.5× = zoom ratio 6.4 : 1</text></svg>",
   "caption": "Inside a zoom body, two lens groups slide along the axis as the knob turns. Their spacing sets the magnification while the image stays in focus."
  },
  "example": "<p>A stereo microscope with 0.7× to 4.5× zoom and 10× eyepieces (field number 22) looks at a house fly about 7 mm long. At 7× total the field of view is 22 ÷ 0.7 ≈ 31 mm, so the whole fly fits with room to spare. Zooming to 45× shrinks the field to 22 ÷ 4.5 ≈ 4.9 mm: now one compound eye, about 1 to 1.5 mm across, fills a good part of the view and its thousands of hexagonal facets are visible, each about 20 µm wide. The image stays in focus the whole way because the zoom is parfocal.</p>",
  "mistakes": [
   "Stereo zoom gives the same detail as a compound microscope at the same number. A stereo at 40× usually has much lower NA than a compound 4× or 10× objective pair, so fine cell detail is not resolved.",
   "The zoom ratio is the top magnification. It is the top divided by the bottom setting (for example 4.5 ÷ 0.7 = 6.4).",
   "Focus should be set at the lowest zoom. Set focus at the highest zoom first, then zoom out; small focus errors are hidden at low power.",
   "A 0.5× auxiliary lens is useless. It halves magnification but roughly doubles working distance and widens the field, which is ideal for large objects or soldering."
  ],
  "quiz": [
   {
    "q": "A stereo zoom goes from 0.8× to 5×. Its zoom ratio is:",
    "c": [
     "5 : 1",
     "40 : 1",
     "4.2 : 1",
     "6.25 : 1"
    ],
    "a": 3,
    "why": "Zoom ratio = 5 ÷ 0.8 = 6.25."
   },
   {
    "q": "How does a stereo microscope create a 3D view?",
    "c": [
     "Each eye gets an image from a slightly different angle",
     "It uses a laser",
     "It takes two photos and merges them",
     "It uses polarized light"
    ],
    "a": 0,
    "why": "Two light paths about 10 to 16 degrees apart give each eye a different viewpoint."
   },
   {
    "q": "With 10× eyepieces and a 0.7× to 4.5× zoom, total magnification ranges from:",
    "c": [
     "0.7× to 4.5×",
     "70× to 450×",
     "17× to 55×",
     "7× to 45×"
    ],
    "a": 3,
    "why": "Multiply the zoom by 10: 7× to 45×."
   },
   {
    "q": "How should you set focus on a parfocal zoom?",
    "c": [
     "At lowest zoom",
     "It never needs focus",
     "At highest zoom, then zoom out",
     "With the condenser"
    ],
    "a": 2,
    "why": "Focusing at maximum zoom, where depth of field is thinnest, keeps it sharp across the range."
   },
   {
    "q": "Why can't a stereo microscope show bacteria clearly?",
    "c": [
     "Not enough magnification",
     "It has no light",
     "Its NA is small, so resolution is usually several micrometres",
     "Bacteria are too fast"
    ],
    "a": 2,
    "why": "Low NA (often under 0.1) gives resolution of about 5 to 10 µm, coarser than a bacterium."
   }
  ]
 },
 {
  "id": "u4-03",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "advanced",
  "title": "Digital zoom, pixels and sampling",
  "idea": "<p>A digital camera records an image on a <b>sensor</b>, a chip covered with millions of tiny light-measuring squares called <b>pixels</b>. Each pixel records one brightness value (or one colour sample). Scientific microscope cameras often have pixels 3.45 to 6.5 µm wide; phone camera pixels are about 0.6 to 1.4 µm.</p><p>What matters is the pixel size <b>at the specimen</b>: the camera's pixel size divided by the total magnification onto the sensor. A 6.5 µm pixel behind a 60× objective (with a 1× camera adapter) covers 6.5 ÷ 60 ≈ 0.108 µm, or 108 nm, of the specimen.</p><p><b>Sampling</b> means how finely the image is measured. The <b>Nyquist rule</b> (from the work of Harry Nyquist and Claude Shannon on signals) says you need at least <b>2 pixels across the smallest detail</b> the optics can resolve to record it faithfully; in microscopy, 2.3 to 3 pixels is often recommended. Fewer pixels (<b>undersampling</b>) loses real detail and can create false patterns called <b>aliasing</b> (moiré, wavy stripes that are not in the specimen). Many more pixels than needed (<b>oversampling</b>) records no extra detail but spreads light thinner, making each pixel dimmer and noisier, and shrinks the area recorded.</p><p><b>Digital zoom</b> just enlarges the pixels you already have, either by making each pixel into a bigger block or by <b>interpolation</b> (computing in-between values to smooth the blocks). Neither adds information. It is pure empty magnification: the picture gets bigger, the detail stays the same.</p><p>Software tools differ in what they do. <b>Deconvolution</b> uses a measured model of how the microscope blurs a point (the point spread function, the 3D version of the Airy disk) to reassign out-of-focus light and sharpen images; it improves contrast and can modestly improve resolution, but it cannot recover detail the optics never passed. <b>AI upscaling</b> invents plausible fine detail learned from other images. It can look sharp yet be wrong, so it must never be used as evidence of real structure.</p><p>For screens, the number called magnification depends on the monitor size and is meaningless for science. Always put a <b>scale bar</b> on microscope images.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><defs><pattern id='u43g' width='10' height='10' patternUnits='userSpaceOnUse'><path d='M10 0 L0 0 0 10' fill='none' stroke='currentColor' stroke-width='0.6' opacity='0.4'/></pattern></defs><rect x='20' y='40' width='120' height='120' style='fill:var(--soft)'/><rect x='50' y='90' width='20' height='20' style='fill:var(--acc)'/><rect x='60' y='80' width='10' height='10' style='fill:var(--acc)' opacity='0.5'/><rect x='50' y='110' width='10' height='10' style='fill:var(--acc)' opacity='0.5'/><rect x='90' y='90' width='20' height='20' style='fill:var(--acc)'/><rect x='100' y='80' width='10' height='10' style='fill:var(--acc)' opacity='0.5'/><rect x='90' y='110' width='10' height='10' style='fill:var(--acc)' opacity='0.5'/><rect x='20' y='40' width='120' height='120' fill='url(#u43g)' stroke='currentColor'/><rect x='180' y='40' width='120' height='120' style='fill:var(--soft)'/><rect x='180' y='80' width='40' height='40' style='fill:var(--acc)' opacity='0.45'/><rect x='220' y='80' width='40' height='40' style='fill:var(--acc)'/><rect x='260' y='80' width='40' height='40' style='fill:var(--acc)' opacity='0.45'/><g stroke='currentColor' opacity='0.5'><line x1='220' y1='40' x2='220' y2='160'/><line x1='260' y1='40' x2='260' y2='160'/><line x1='180' y1='80' x2='300' y2='80'/><line x1='180' y1='120' x2='300' y2='120'/></g><rect x='180' y='40' width='120' height='120' fill='none' stroke='currentColor'/><g font-size='12' fill='currentColor' text-anchor='middle'><text x='80' y='180'>2+ pixels per detail</text><text x='80' y='196'>two points seen</text><text x='240' y='180'>too few pixels, zoomed</text><text x='240' y='196'>one blocky blob</text></g></svg>",
   "caption": "Left: with enough small pixels the gap between two points is recorded. Right: with pixels too large, the two points fall into one block; enlarging that image (digital zoom) only makes bigger blocks."
  },
  "example": "<p><b>Matching a camera to a lens.</b> A 60× / 1.40 oil objective in green light (520 nm) resolves 0.61 × 520 ÷ 1.40 ≈ 227 nm. Nyquist needs pixels of 227 ÷ 2 ≈ 113 nm or smaller at the specimen. A camera with 6.5 µm pixels gives 6.5 ÷ 60 = 108 nm: a good match.</p><p>Put the same camera on a 20× / 0.75 objective: resolution 0.61 × 520 ÷ 0.75 ≈ 423 nm, but pixels are 6.5 ÷ 20 = 325 nm, only 1.3 per resolved distance: undersampled. Fine detail the lens delivers is lost, and a 1.5× or 2× camera adapter would recover it. Digital zoom afterwards would not.</p>",
  "mistakes": [
   "Digital zoom is the same as optical zoom. Digital zoom enlarges existing pixels and adds no detail; optical zoom or a higher-NA lens forms a genuinely more detailed image.",
   "More megapixels always means more detail. Once sampling passes about 2 to 3 pixels per resolved distance, more pixels add no detail, only noise and file size.",
   "AI-enhanced images show real hidden structure. AI upscaling invents plausible detail; it is not measurement.",
   "Sampling only matters for expensive cameras. Even a phone held to an eyepiece can undersample or oversample; the rule is the same."
  ],
  "quiz": [
   {
    "q": "What does digital zoom add to an image?",
    "c": [
     "New detail",
     "Nothing but bigger pixels",
     "Higher NA",
     "Better contrast from the lens"
    ],
    "a": 1,
    "why": "It only enlarges or interpolates existing pixels; information content is unchanged."
   },
   {
    "q": "The Nyquist rule says you need at least how many pixels across the smallest resolvable detail?",
    "c": [
     "0.5",
     "2",
     "1",
     "10"
    ],
    "a": 1,
    "why": "At least 2 samples per resolved distance (2.3 to 3 recommended) are needed to record it."
   },
   {
    "q": "A camera with 6.5 µm pixels behind a 100× objective has a pixel size at the specimen of:",
    "c": [
     "650 nm",
     "65 nm",
     "6.5 nm",
     "6.5 µm"
    ],
    "a": 1,
    "why": "6.5 µm ÷ 100 = 0.065 µm = 65 nm."
   },
   {
    "q": "What is aliasing?",
    "c": [
     "Light bending in glass",
     "The Airy disk rings",
     "A type of stain",
     "False patterns created by undersampling"
    ],
    "a": 3,
    "why": "When detail is sampled too coarsely, it can show up as false, wavy patterns (moiré)."
   },
   {
    "q": "Why should AI upscaling not be used to claim new structures?",
    "c": [
     "It is too slow",
     "It reduces brightness",
     "It invents plausible detail rather than measuring it",
     "It needs oil"
    ],
    "a": 2,
    "why": "AI fills in detail learned from other images, which may not exist in the specimen."
   }
  ]
 },
 {
  "id": "u4-04",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "advanced",
  "title": "Electron zoom",
  "idea": "<p>Electron microscopes use a beam of electrons instead of light, focused by <b>electromagnetic lenses</b>: coils of copper wire wrapped around iron pieces, which make a magnetic field that bends the electrons' paths. Changing the electric current in a coil changes its focal length, so these microscopes zoom over huge ranges with no moving lenses. Ernst Ruska and Max Knoll built the first one in 1931; Ruska shared the 1986 Nobel Prize in Physics for it.</p><p><b>SEM</b> (scanning electron microscope) moves a finely focused spot of electrons across the specimen line by line, like a raster, and measures the electrons that bounce off or are knocked out of the surface at each point. The picture is built on a screen point by point. Its magnification is simply <b>screen width ÷ scanned width</b>. Scan a 10 µm wide area on a 100 mm wide display and you get 10,000×; scan 0.1 µm and you get 1,000,000×. Zoom is just scanning a smaller area. The real limit is the size of the beam spot and how far electrons spread inside the sample; the best modern SEMs resolve about 0.4 to 1 nm.</p><p><b>TEM</b> (transmission electron microscope) sends electrons through a very thin slice, usually under 100 nm thick, and forms an image with a series of magnetic lenses, much like a light microscope turned upside down. Changing lens currents sets magnification from about 50× up to roughly 1 to 2 million times at the camera; displayed images are often described as tens of millions of times.</p><p><b>Why electrons see atoms.</b> Electrons behave as waves with a tiny wavelength that shrinks as they are accelerated harder: 3.70 pm at 100 kV, 2.51 pm at 200 kV, 1.97 pm at 300 kV (a picometre, pm, is 0.001 nm). That is about 200,000 times shorter than green light.</p><p><b>What really limits it.</b> First, <b>lens aberrations</b>: Otto Scherzer proved in 1936 that round magnetic lenses always have spherical aberration (edge rays focus too strongly), and they also have chromatic aberration (electrons of slightly different energy focus differently). This forces tiny apertures, an NA of about 0.01 to 0.03, giving older microscopes about 0.17 to 0.2 nm resolution. <b>Aberration correctors</b>, sets of multipole magnets built from the late 1990s by Max Haider, Harald Rose and Knut Urban, and by Ondrej Krivanek for scanning TEM, cancel these faults; corrected microscopes reach about 0.05 nm. In 2021 a Cornell team using electron ptychography (a computational method that reconstructs the image from many diffraction patterns) reached instrumental blurring under 20 pm, limited by the thermal jiggling of the atoms themselves.</p><p>Second, <b>sample damage</b>: fast electrons break chemical bonds and knock atoms out of place. Biological samples tolerate only a small dose, so cryo-electron microscopy (cryo-EM, Nobel Prize in Chemistry 2017) images frozen molecules with low doses, around 40 to 60 electrons per square ångström, and averages thousands of copies. Third, the beam needs a <b>high vacuum</b>, so samples must be dry, frozen or specially prepared.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='30' width='120' height='120' style='fill:var(--soft)' stroke='currentColor'/><path d='M28 42 L132 42 M28 54 L132 54 M28 66 L132 66 M28 78 L132 78' stroke='currentColor' opacity='0.4'/><rect x='92' y='92' width='22' height='22' fill='none' style='stroke:var(--acc)' stroke-width='3'/><text x='80' y='24' font-size='12' fill='currentColor' text-anchor='middle'>specimen</text><rect x='190' y='40' width='110' height='100' fill='none' stroke='currentColor' stroke-width='2'/><rect x='196' y='46' width='98' height='88' style='fill:var(--acc)' opacity='0.25'/><text x='245' y='94' font-size='12' fill='currentColor' text-anchor='middle'>same screen</text><line x1='114' y1='92' x2='196' y2='46' style='stroke:var(--acc)'/><line x1='114' y1='114' x2='196' y2='134' style='stroke:var(--acc)'/><g font-size='12' fill='currentColor'><text x='10' y='172'>scan 10 µm wide on 100 mm screen: 10,000×</text><text x='10' y='190'>scan 0.1 µm wide: 1,000,000×</text></g></svg>",
   "caption": "SEM zoom: the beam scans a whole area or a tiny box of the specimen, and either is shown on the same screen. Scanning a smaller area gives higher magnification."
  },
  "example": "<p>An SEM images a pollen grain about 30 µm wide. Scanning a 40 µm wide area onto a 100 mm wide display gives 2,500×, showing the whole spiky grain. Shrinking the scan to 2 µm wide gives 50,000× and shows the surface texture between spikes; the field-emission SEM's 1 nm resolution means detail down to a few nanometres is real.</p><p>A 200 kV TEM uses electrons of wavelength 2.51 pm. Without a corrector it resolves about 0.2 nm (about 80 times the wavelength). With a spherical aberration corrector it resolves about 0.06 to 0.08 nm, enough to separate atomic columns in silicon that are only 0.136 nm apart when viewed along certain crystal directions.</p>",
  "mistakes": [
   "Electron microscopes resolve detail equal to their wavelength. Lens aberrations and sample damage set the limit, tens of picometres at best, not 2 pm.",
   "SEM magnification is a fixed property of the lens. In SEM it is just screen width ÷ scanned width; resolution, not magnification, is the meaningful figure.",
   "Electron microscopes can image living cells. The vacuum and beam damage rule that out; samples are fixed, dried, coated, sectioned or frozen.",
   "The highest magnification always gives the best picture. Beyond the beam's resolution, more magnification is empty, and higher doses damage the sample more."
  ],
  "quiz": [
   {
    "q": "How is magnification changed in an SEM?",
    "c": [
     "By swapping glass lenses",
     "By adding oil",
     "By changing the eyepiece",
     "By scanning a smaller or larger area onto the same screen"
    ],
    "a": 3,
    "why": "SEM magnification = display width ÷ scanned width."
   },
   {
    "q": "How does a TEM change magnification without moving lenses?",
    "c": [
     "By using filters",
     "By tilting the sample",
     "By changing the vacuum",
     "By changing the current in its electromagnetic lenses"
    ],
    "a": 3,
    "why": "Lens current sets the magnetic field strength and so the focal length."
   },
   {
    "q": "What is the electron wavelength at 100 kV?",
    "c": [
     "3.70 pm",
     "370 nm",
     "3.70 nm",
     "0.37 mm"
    ],
    "a": 0,
    "why": "The relativistic de Broglie wavelength at 100 kV is 3.70 pm."
   },
   {
    "q": "What did aberration correctors achieve in TEM?",
    "c": [
     "Colour images",
     "Living samples",
     "Imaging in air",
     "Resolution of about 0.05 nm"
    ],
    "a": 3,
    "why": "Correcting spherical (and chromatic) aberration lets TEMs reach about 50 pm."
   },
   {
    "q": "What limits resolution for biological samples in cryo-EM?",
    "c": [
     "Lack of magnification",
     "Oil",
     "Eyepiece quality",
     "Electron beam damage at higher doses"
    ],
    "a": 3,
    "why": "Fragile molecules tolerate only low doses, so images are noisy and must be averaged."
   }
  ]
 },
 {
  "id": "u4-05",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "advanced",
  "title": "Probe zoom: STM and AFM",
  "idea": "<p><b>Scanning probe microscopes</b> use no lenses at all. A very sharp tip is moved back and forth across a surface while a sensor measures something at each point. The computer builds a map, pixel by pixel. Because there are no lenses, there is no diffraction limit; resolution is set by how sharp the tip is and how precisely it can be moved.</p><p>The <b>scanning tunnelling microscope (STM)</b> was invented by Gerd Binnig and Heinrich Rohrer at IBM Zurich in 1981; they shared the 1986 Nobel Prize in Physics. A metal tip (usually tungsten or platinum-iridium), ideally ending in a single atom, is held about 0.5 to 1 nm above a surface that conducts electricity. A small voltage (about 0.01 to 2 V) is applied. Although the tip does not touch, electrons leak across the gap by a quantum effect called <b>tunnelling</b>, giving a tiny current, typically 0.1 to 10 nA (nanoamperes). This current changes about <b>10 times for every 0.1 nm</b> change in gap, so the microscope senses height changes of about 1 pm (0.001 nm) and resolves individual atoms side by side at about 0.1 nm.</p><p>The <b>atomic force microscope (AFM)</b>, invented in 1986 by Binnig, Calvin Quate and Christoph Gerber, works on any surface, including insulators and samples under liquid. Its tip sits under a tiny springboard called a <b>cantilever</b>. As the tip feels the surface, the cantilever bends; a laser beam bouncing off the cantilever onto a light detector measures the bend. Height resolution is about 0.1 nm or better. Side-to-side resolution is usually limited by the tip's radius, typically 2 to 10 nm, so features look wider than they are (<b>tip convolution</b>). With special tips and conditions, AFM can show atoms and even the chemical bonds in single molecules (IBM Zurich, 2009, using a tip capped with one carbon monoxide molecule).</p><p><b>Probe zoom is scan size.</b> Tips are moved by <b>piezoelectric</b> scanners, crystals that change length by tiny amounts when a voltage is applied. To zoom, you simply scan a smaller square. An AFM might scan 90 µm × 90 µm to see a whole cell, then 1 µm, then 20 nm. With 512 pixels per line, a 20 nm scan gives 0.04 nm per pixel.</p><p>Limits: probes see only surfaces, scans are slow (seconds to minutes per image for standard instruments, though high-speed AFM records video at around 10 frames per second), and the tip shape, vibration and temperature drift all affect results. STM needs a conducting surface and usually very clean conditions, often in ultra-high vacuum.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><polygon points='120,12 180,12 154,112 146,112' style='fill:var(--soft)' stroke='currentColor'/><circle cx='150' cy='117' r='6' style='fill:var(--acc)'/><g style='fill:var(--acc2)' opacity='0.8' stroke='currentColor'><circle cx='40' cy='150' r='12'/><circle cx='66' cy='150' r='12'/><circle cx='92' cy='150' r='12'/><circle cx='118' cy='150' r='12'/><circle cx='144' cy='150' r='12'/><circle cx='170' cy='150' r='12'/><circle cx='196' cy='150' r='12'/><circle cx='222' cy='150' r='12'/><circle cx='248' cy='150' r='12'/><circle cx='274' cy='150' r='12'/><circle cx='300' cy='150' r='12'/></g><path d='M30 124 Q40 118 53 124 T79 124 T105 124 T131 124 T157 124 T183 124 T209 124 T235 124 T261 124 T287 124' fill='none' stroke='currentColor' stroke-dasharray='3 3'/><line x1='150' y1='123' x2='150' y2='138' style='stroke:var(--acc)' stroke-width='2'/><g font-size='12' fill='currentColor'><text x='192' y='34'>piezo scanner</text><text x='192' y='50'>moves the tip</text><text x='192' y='66'>in x, y and z</text><text x='12' y='104'>tip path</text><text x='10' y='186'>current changes about 10 times per 0.1 nm</text></g></svg>",
   "caption": "An STM tip ending in a single atom hovers about 0.5 to 1 nm above a row of surface atoms. The tunnelling current across the gap is so sensitive to distance that the tip's path traces each atom's bump."
  },
  "example": "<p>An STM images a graphite surface. Starting with a 500 nm scan to find a flat terrace, you zoom to 5 nm × 5 nm. With 256 pixels per line, each pixel is about 0.02 nm, finer than the 0.246 nm spacing of the bright spots in graphite's pattern, so the atom lattice appears as a neat triangular array. If the tip moves just 0.1 nm closer, the current jumps about tenfold, which the feedback circuit corrects in microseconds.</p><p>An AFM tip of radius 10 nm scanning a DNA strand (2 nm wide) records it as about 10 to 20 nm wide, because the tip's side touches the strand before its apex is over it, while its height is measured much more faithfully (often reading about 0.5 to 1 nm, a little under the true 2 nm, because the tip presses on the soft strand).</p>",
  "mistakes": [
   "STM takes a photograph of atoms. It maps tunnelling current at each point, which reflects the electron states of the surface, not light.",
   "AFM width measurements are always exact. The tip's radius widens features; heights are reliable, widths need correcting.",
   "Probe microscopes zoom with lenses. They have no lenses; zooming means scanning a smaller area.",
   "STM works on any material. STM needs a conducting surface; AFM is used for insulators and biological samples."
  ],
  "quiz": [
   {
    "q": "What does an STM measure at each point?",
    "c": [
     "Reflected light",
     "Sound waves",
     "Tunnelling current between tip and surface",
     "Magnetic field"
    ],
    "a": 2,
    "why": "A tiny quantum tunnelling current flows across the gap and is extremely sensitive to distance."
   },
   {
    "q": "About how much does the tunnelling current change when the gap changes by 0.1 nm?",
    "c": [
     "1%",
     "Doubles",
     "Not at all",
     "About 10 times"
    ],
    "a": 3,
    "why": "The current falls roughly tenfold per 0.1 nm (1 Å), which gives STM its huge height sensitivity."
   },
   {
    "q": "How does an AFM detect the surface?",
    "c": [
     "It uses a phase ring",
     "It counts electrons passing through",
     "A laser measures the bending of a cantilever carrying the tip",
     "It heats the sample"
    ],
    "a": 2,
    "why": "The cantilever bends as the tip feels forces; a reflected laser beam measures the bend."
   },
   {
    "q": "How do you zoom in with a probe microscope?",
    "c": [
     "Change the objective",
     "Add oil",
     "Raise the voltage only",
     "Scan a smaller area"
    ],
    "a": 3,
    "why": "Magnification in scanning probes is set by the scan size."
   },
   {
    "q": "Who invented the STM?",
    "c": [
     "Ruska and Knoll",
     "Binnig and Rohrer",
     "Hooke",
     "Zernike"
    ],
    "a": 1,
    "why": "Binnig and Rohrer built the STM at IBM Zurich in 1981 and won the 1986 Nobel Prize."
   }
  ]
 },
 {
  "id": "u4-06",
  "unit": 4,
  "unitName": "Zoom: kinds and real limits",
  "level": "advanced",
  "title": "The ladder from 1× to 50,000,000×",
  "idea": "<p>No single instrument covers every size. Each one has a range where it shines and a wall where it stops. Put together, they form a ladder from what your eye sees down to single atoms.</p><ul><li><b>Naked eye</b>: 1×, resolves about 0.1 mm.</li><li><b>Hand lens or magnifier</b>: 2× to about 20×, details down to a few tens of micrometres.</li><li><b>Stereo microscope</b>: about 5× to 200×, whole objects in 3D, resolution about 1 to 10 µm, long working distance.</li><li><b>Compound light microscope</b>: about 40× to 1500×, living or stained cells, resolution down to about 0.2 µm (200 nm). The wall is diffraction of light.</li><li><b>Super-resolution light microscopy</b>: same magnification range but effective resolution about 100 nm (SIM), 20 to 50 nm (STED), 10 to 30 nm (PALM, STORM), a few nm (MINFLUX), only for fluorescent labels.</li><li><b>SEM</b>: about 10× to over 1,000,000×, surfaces in 3D-looking detail, resolution about 0.4 to 5 nm. Walls: beam size, electron spread in the sample, vacuum.</li><li><b>TEM</b>: about 50× to 1 to 2 million at the camera (tens of millions on a display), thin slices, resolution 0.05 to 0.2 nm. Walls: lens aberrations, sample damage, thin samples only.</li><li><b>STM and AFM</b>: scan areas from about 100 µm down to a few nanometres, atoms on surfaces at about 0.1 nm side to side and 0.001 to 0.1 nm in height. Walls: tip sharpness, surfaces only, slow.</li></ul><p>Why does each take over where it does? The rule is always the same: useful magnification stops where resolution stops. A light microscope at 5000× would only show bigger blurs of 200 nm, so beyond about 1000 × NA we switch to electrons, whose tiny wavelength removes that wall. Electron beams, in turn, cannot easily map the gentle force or current of single surface atoms without damage, so probes take over for surfaces.</p><p>The choice also depends on the sample. Living and moving: light. Whole surface, high detail: SEM. Inside structure at the nanometre scale: TEM or cryo-EM. Atoms on a flat surface: STM or AFM.</p><p>Big magnification numbers are often quoted for electron microscopes, but they depend on screen size. At 50,000,000×, an atom 0.2 nm wide would appear 10 mm wide on a screen. Resolution, in nanometres or picometres, is the honest measure of what an instrument can show.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><g font-size='12' fill='currentColor'><text x='4' y='34'>eye</text><text x='4' y='56'>light</text><text x='4' y='78'>super-res</text><text x='4' y='100'>SEM</text><text x='4' y='122'>TEM</text><text x='4' y='144'>STM/AFM</text></g><rect x='85' y='24' width='28' height='12' style='fill:var(--acc)' opacity='0.8'/><rect x='113' y='46' width='76' height='12' style='fill:var(--acc)' opacity='0.8'/><rect x='189' y='68' width='28' height='12' style='fill:var(--acc2)' opacity='0.8'/><rect x='141' y='90' width='113' height='12' style='fill:var(--acc2)' opacity='0.8'/><rect x='169' y='112' width='121' height='12' style='fill:var(--acc)' opacity='0.8'/><rect x='141' y='134' width='141' height='12' style='fill:var(--acc2)' opacity='0.8'/><line x1='85' y1='160' x2='310' y2='160' stroke='currentColor'/><g stroke='currentColor'><line x1='85' y1='156' x2='85' y2='164'/><line x1='169' y1='156' x2='169' y2='164'/><line x1='254' y1='156' x2='254' y2='164'/><line x1='310' y1='156' x2='310' y2='164'/></g><g font-size='12' fill='currentColor' text-anchor='middle'><text x='85' y='178'>1 mm</text><text x='169' y='178'>1 µm</text><text x='254' y='178'>1 nm</text><text x='300' y='178'>10 pm</text><text x='197' y='196'>size of detail resolved (log scale)</text></g></svg>",
   "caption": "The ladder of instruments on a log scale of detail size. Each bar shows roughly the range of detail that instrument resolves well, from about 1 mm for the eye to about 0.05 nm for corrected TEM."
  },
  "example": "<p>Follow a house fly down the ladder. Eye: a 7 mm insect with two big red eyes. Stereo at 20×: each compound eye shows thousands of facets about 20 µm wide. Compound microscope on a thin section at 400×: individual light-sensing cells under each facet. SEM at 5,000×: tiny hairs a few micrometres long standing between the facets. TEM at 100,000×: inside each light-sensing cell, a tightly packed brush of membrane tubes about 50 nm wide that catch light. At each step the previous instrument had hit its wall.</p>",
  "mistakes": [
   "The instrument with the biggest magnification number is the best. Resolution and what the sample allows matter far more than the magnification figure.",
   "Electron microscopes replace light microscopes. Light is still essential for living cells, colour, fluorescence and speed; the instruments complement each other.",
   "A light microscope at 5000× would show viruses. Beyond about 1000 × NA magnification is empty; a 100 nm virus is below the 200 nm limit.",
   "One instrument can cover the whole ladder. Each technique has a physical wall (wavelength, aberrations, damage, tip size) and a sample requirement."
  ],
  "quiz": [
   {
    "q": "Which instrument takes over below about 200 nm for unlabeled structure inside cells?",
    "c": [
     "Stereo microscope",
     "Hand lens",
     "Phone camera",
     "Transmission electron microscope"
    ],
    "a": 3,
    "why": "TEM resolves nanometre and sub-nanometre detail inside thin sections, far below the light limit."
   },
   {
    "q": "For atoms on a clean conducting surface, the best choice is:",
    "c": [
     "STM",
     "Compound light microscope",
     "Stereo microscope",
     "Darkfield"
    ],
    "a": 0,
    "why": "STM maps tunnelling current with about 0.1 nm side-to-side resolution on conducting surfaces."
   },
   {
    "q": "At 50,000,000×, how wide would a 0.2 nm atom appear?",
    "c": [
     "10 mm",
     "1 mm",
     "0.1 mm",
     "1 m"
    ],
    "a": 0,
    "why": "0.2 nm × 50,000,000 = 10,000,000 nm = 10 mm."
   },
   {
    "q": "Which is the honest measure of what an instrument can show?",
    "c": [
     "Magnification",
     "Resolution",
     "Screen size",
     "Price"
    ],
    "a": 1,
    "why": "Magnification depends on display; resolution tells the smallest real detail."
   },
   {
    "q": "Which instrument is best for watching living cells move?",
    "c": [
     "SEM",
     "TEM",
     "Light microscope",
     "STM"
    ],
    "a": 2,
    "why": "Light microscopes work in air or water with living samples; electron microscopes need vacuum."
   }
  ]
 },
 {
  "id": "u6-01",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "beginner",
  "title": "Sizes and units",
  "idea": "<p>Microscopy covers a huge range of sizes, so it uses a ladder of units, each <b>1000 times smaller</b> than the one before:</p><ul><li><b>metre (m)</b>: about one long step.</li><li><b>millimetre (mm)</b>: one thousandth of a metre, 10⁻³ m. A grain of sand.</li><li><b>micrometre (µm)</b>, also called a micron: one thousandth of a millimetre, 10⁻⁶ m. The symbol µ is the Greek letter mu, meaning micro. Cells and bacteria.</li><li><b>nanometre (nm)</b>: one thousandth of a micrometre, 10⁻⁹ m. Viruses, proteins, the wavelength of light (400 to 700 nm).</li><li><b>picometre (pm)</b>: one thousandth of a nanometre, 10⁻¹² m. Electron wavelengths, the size of atomic vibrations.</li></ul><p>One more unit is common in atom-scale work: the <b>ångström (Å)</b>, named after the Swedish physicist Anders Jonas Ångström. 1 Å = 0.1 nm = 100 pm = 10⁻¹⁰ m. Atoms are about 1 to 3 Å across, which is why crystal and protein scientists like it.</p><p><b>Powers of ten</b> are a shorthand for counting zeros. 10³ means 1000; 10⁻³ means 1 ÷ 1000 = 0.001. Each step of 10 is called an <b>order of magnitude</b>. A cell (10 µm = 10⁻⁵ m) is four orders of magnitude bigger than a protein (1 nm = 10⁻⁹ m), meaning 10,000 times bigger.</p><p><b>Converting</b>: going to a smaller unit, multiply by 1000 per step (move the decimal point 3 places right); going to a bigger unit, divide by 1000 per step (3 places left). So 7.5 µm = 7500 nm = 0.0075 mm.</p><p>On microscope images, sizes are shown with a <b>scale bar</b>, a line labelled with the real length it represents, such as 10 µm. Measure an object against the bar to estimate its size.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><g stroke='currentColor' style='fill:var(--soft)'><rect x='6' y='50' width='50' height='34' rx='4'/><rect x='68' y='50' width='50' height='34' rx='4'/><rect x='130' y='50' width='50' height='34' rx='4'/><rect x='192' y='50' width='50' height='34' rx='4'/><rect x='254' y='50' width='50' height='34' rx='4'/></g><g font-size='13' fill='currentColor' text-anchor='middle'><text x='31' y='72'>1 m</text><text x='93' y='72'>1 mm</text><text x='155' y='72'>1 µm</text><text x='217' y='72'>1 nm</text><text x='279' y='72'>1 pm</text></g><g font-size='12' fill='currentColor' text-anchor='middle'><text x='62' y='38'>÷1000</text><text x='124' y='38'>÷1000</text><text x='186' y='38'>÷1000</text><text x='248' y='38'>÷1000</text><text x='31' y='104'>10⁰ m</text><text x='93' y='104'>10⁻³ m</text><text x='155' y='104'>10⁻⁶ m</text><text x='217' y='104'>10⁻⁹ m</text><text x='279' y='104'>10⁻¹² m</text></g><g fill='currentColor'><polygon points='56,64 66,67 56,70'/><polygon points='118,64 128,67 118,70'/><polygon points='180,64 190,67 180,70'/><polygon points='242,64 252,67 242,70'/></g><text x='160' y='140' font-size='12' fill='currentColor' text-anchor='middle'>1 ångström (Å) = 0.1 nm = 100 pm</text><text x='160' y='164' font-size='12' fill='currentColor' text-anchor='middle'>each step is 1000 times smaller</text></svg>",
   "caption": "The unit ladder used in microscopy. Each unit is one thousandth of the one to its left; the ångström sits between the nanometre and the picometre."
  },
  "example": "<p>Converting real objects:</p><ul><li>Red blood cell: 7.5 µm = 7500 nm = 0.0075 mm.</li><li><i>E. coli</i> bacterium: 2 µm long = 2000 nm.</li><li>Influenza virus: about 100 nm = 0.1 µm.</li><li>DNA double helix: 2 nm wide = 20 Å.</li><li>Carbon-carbon bond in graphene: 0.142 nm = 1.42 Å = 142 pm.</li></ul><p>Comparing: a red blood cell (7500 nm) is 75 times wider than a flu virus (100 nm), and the virus is 50 times wider than DNA (2 nm).</p>",
  "mistakes": [
   "A micrometre and a millimetre differ by 10 times. They differ by 1000 times.",
   "µm and nm are interchangeable in conversation. A 1 µm bacterium is 1000 nm; mixing them up is a thousandfold error.",
   "An ångström is a nanometre. 1 Å is 0.1 nm, ten times smaller.",
   "Negative powers of ten mean negative sizes. 10⁻⁶ means one millionth, a small positive number."
  ],
  "quiz": [
   {
    "q": "How many nanometres are in one micrometre?",
    "c": [
     "10",
     "100",
     "1000",
     "1,000,000"
    ],
    "a": 2,
    "why": "Each step on the unit ladder is a factor of 1000."
   },
   {
    "q": "7.5 µm equals:",
    "c": [
     "75 nm",
     "0.75 mm",
     "7500 nm",
     "750 pm"
    ],
    "a": 2,
    "why": "Multiply by 1000 to go from µm to nm: 7.5 × 1000 = 7500 nm."
   },
   {
    "q": "One ångström equals:",
    "c": [
     "0.1 nm",
     "1 nm",
     "10 nm",
     "1 pm"
    ],
    "a": 0,
    "why": "1 Å = 10⁻¹⁰ m = 0.1 nm = 100 pm."
   },
   {
    "q": "10⁻⁹ m is:",
    "c": [
     "a millimetre",
     "a micrometre",
     "a picometre",
     "a nanometre"
    ],
    "a": 3,
    "why": "Nano means one billionth, 10⁻⁹."
   },
   {
    "q": "How many orders of magnitude separate 10 µm from 1 nm?",
    "c": [
     "2",
     "6",
     "4",
     "9"
    ],
    "a": 2,
    "why": "10 µm is 10⁻⁵ m and 1 nm is 10⁻⁹ m, a difference of 10⁴, four orders of magnitude."
   }
  ]
 },
 {
  "id": "u6-02",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "beginner",
  "title": "From the naked eye down to 0.1 mm",
  "idea": "<p>The naked eye resolves about 0.1 mm (100 µm) at the comfortable reading distance of 25 cm. Things around that size sit right on the border: you may see that something is there, a speck or a thread, but not its shape.</p><p>Real sizes near the limit:</p><ul><li><b>Human hair</b>: usually about 50 to 100 µm thick (very fine hair about 20 µm, coarse up to about 180 µm). You see it because it is long, even though its width is near the limit.</li><li><b>House dust mite</b>: about 0.25 to 0.35 mm long. A faint moving speck at best; its eight legs need at least a 10× to 20× lens.</li><li><b>Pollen grains</b>: mostly 10 to 100 µm; ragweed about 20 µm, pine about 50 to 90 µm with its two air sacs. Pollen shows only as yellow dust.</li><li><b>Paramecium</b>: about 0.1 to 0.3 mm, a tiny moving dot in pond water.</li><li><b>Amoeba proteus</b>: up to about 0.5 to 0.7 mm, just visible as a speck.</li><li><b>Human egg cell</b>: about 0.1 to 0.12 mm, about the size of the full stop at the end of a sentence.</li><li><b>Table salt grain</b>: about 0.3 to 0.5 mm cubes.</li><li><b>Tardigrade</b> (water bear): about 0.3 to 0.5 mm, up to about 1.2 mm.</li></ul><p>What tool for this level? A hand lens (5× to 20×) or a stereo microscope (10× to 40×) is ideal. Both show these objects as whole, solid things in natural colour, with plenty of room to work, and a stereo microscope gives depth. A compound microscope at 40× to 100× total also works for flat, see-through things like a mite on a slide or a hair.</p><p>Below about 0.1 mm, unaided eyes see nothing useful, and from about 20 µm down even a hand lens gives up. That is where the compound microscope takes over.</p>",
  "visual": {
   "svg": "<svg viewBox='0 0 320 200' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='100' x2='300' y2='100' stroke='currentColor' stroke-width='2'/><line x1='207' y1='50' x2='207' y2='140' style='stroke:var(--acc)' stroke-width='2' stroke-dasharray='5 4'/><text x='207' y='42' font-size='12' fill='currentColor' text-anchor='middle'>eye limit 0.1 mm</text><g style='fill:var(--acc2)' stroke='currentColor'><circle cx='48' cy='100' r='6'/><circle cx='162' cy='100' r='6'/><circle cx='221' cy='100' r='6'/><circle cx='263' cy='100' r='6'/></g><g font-size='12' fill='currentColor' text-anchor='middle'><text x='48' y='84'>flea 2 mm</text><text x='162' y='124'>dust mite 0.3 mm</text><text x='240' y='84'>hair 70 µm</text><text x='268' y='124'>pollen 25 µm</text></g><g stroke='currentColor'><line x1='20' y1='144' x2='20' y2='152'/><line x1='113' y1='144' x2='113' y2='152'/><line x1='207' y1='144' x2='207' y2='152'/><line x1='300' y1='144' x2='300' y2='152'/></g><g font-size='12' fill='currentColor' text-anchor='middle'><text x='20' y='168'>1 cm</text><text x='113' y='168'>1 mm</text><text x='207' y='168'>0.1 mm</text><text x='296' y='168'>10 µm</text><text x='160' y='192'>right of the dashed line needs a lens</text></g></svg>",
   "caption": "Objects near the eye's limit on a log scale. A flea and a dust mite are visible, if tiny; a hair's width and a pollen grain lie at or beyond the 0.1 mm limit."
  },
  "example": "<p>Put a pinch of house dust on a dark card. By eye you see grey fluff and a few specks. Under a stereo microscope at 20×, a 0.3 mm speck becomes a 6 mm image: a pale, round-bodied dust mite with eight legs. A human hair beside it, 70 µm thick, now looks 1.4 mm wide, and its scaly surface starts to show at 40×. Pollen at 25 µm is still just a yellow grain; to see its spiky or netted surface you need a compound microscope at 400× or an SEM.</p>",
  "mistakes": [
   "You can't see anything smaller than 1 mm. Healthy eyes can just make out specks of about 0.1 mm, like a human egg cell or a large protozoan.",
   "A human hair is about 1 mm thick. It is usually 50 to 100 µm, ten to twenty times thinner.",
   "Seeing a speck means seeing its shape. Near the limit you detect objects but cannot resolve their shape or parts.",
   "Dust mites are invisible to everyone. At 0.25 to 0.35 mm they are at the edge of vision; a hand lens shows them clearly."
  ],
  "quiz": [
   {
    "q": "About how thick is a typical human hair?",
    "c": [
     "5 µm",
     "0.5 mm",
     "1 mm",
     "50 to 100 µm"
    ],
    "a": 3,
    "why": "Most human hair is roughly 50 to 100 µm across."
   },
   {
    "q": "A house dust mite is about:",
    "c": [
     "3 µm",
     "30 µm",
     "0.3 mm",
     "3 mm"
    ],
    "a": 2,
    "why": "Adult house dust mites are about 0.25 to 0.35 mm long."
   },
   {
    "q": "Which tool is best for seeing a dust mite in 3D?",
    "c": [
     "TEM",
     "STM",
     "Stereo microscope",
     "Phase contrast at 1000×"
    ],
    "a": 2,
    "why": "A stereo microscope at 10× to 40× shows whole small animals in 3D with natural colour."
   },
   {
    "q": "Most pollen grains measure about:",
    "c": [
     "1 to 5 mm",
     "1 to 10 nm",
     "10 to 100 µm",
     "0.1 to 1 µm"
    ],
    "a": 2,
    "why": "Pollen ranges mostly from about 10 to 100 µm depending on species."
   }
  ]
 },
 {
  "id": "u6-03",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "beginner",
  "title": "Cells",
  "idea": "<p>Cells are the basic units of life, and most are 10 to 100 µm across: too small for the eye, easy for a compound microscope. This is the home ground of the light microscope.</p><p><b>Plant cells</b> are usually 10 to 100 µm and boxy, with a stiff <b>cell wall</b> (made of cellulose) outside the cell membrane. Some are much larger: onion skin cells are about 200 to 400 µm long and about 50 µm wide. <b>Animal cells</b> are usually 10 to 30 µm and have no wall. Cheek lining cells are flat, about 50 to 60 µm across. A typical <b>nucleus</b> (the control centre holding the DNA) is about 5 to 10 µm.</p><p>Blood gives a good size set: <b>red blood cells</b> 7 to 8 µm across and about 2 µm thick, shaped like a disc pressed in on both sides (biconcave), with no nucleus in mammals; <b>white blood cells</b> about 7 to 15 µm (small lymphocytes about 7 to 10, neutrophils about 12 to 15); <b>platelets</b> 2 to 3 µm fragments. A human egg cell is the giant at about 100 to 120 µm; a sperm cell has a head about 5 µm long and a total length of about 50 to 60 µm. Nerve cells have bodies of about 4 to 100 µm, but their long fibres (axons) can reach about 1 m.</p><p><b>What a light microscope shows inside cells:</b></p><ul><li>Cell outline (membrane) and, in plants, the cell wall.</li><li>Nucleus, and inside it the <b>nucleolus</b> (where ribosome parts are made), about 1 to 5 µm.</li><li>In plant cells, <b>chloroplasts</b> (green, about 3 to 10 µm), a big central <b>vacuole</b> (a water-filled sac), and often <b>cytoplasmic streaming</b> (the cell contents flowing in a loop).</li><li><b>Chromosomes</b> during cell division, condensed to a few micrometres long, especially well in onion root tips.</li><li><b>Cilia</b> and <b>flagella</b> on moving cells: only about 0.25 µm wide but up to tens of micrometres long, visible mainly by their beating.</li><li><b>Mitochondria</b> (energy-producing parts, about 0.5 to 1 µm wide) appear only as tiny specks or threads at the resolution limit.</li></ul><p>Smaller parts, like ribosomes and membranes, are far below 0.2 µm and need electron microscopes.</p>",
  "visual": {
   "img": "img/onion.jpg",
   "caption": "Onion skin cells seen with a 40× objective: long, brick-shaped cells with walls, each with a nucleus. Each cell is roughly 200 to 400 µm long."
  },
  "example": "<p>A stained onion skin under a 10×/20 eyepiece and 10× objective (field 2 mm across) shows about 6 to 8 cells end to end, so each is about 250 to 330 µm long. At 40× (field 0.5 mm) one or two cells fill much of the view; the round nucleus, roughly 10 to 20 µm across in onion, sits pressed against the wall by the big vacuole.</p><p>A blood smear at 400× (field 0.5 mm) shows about 65 red cells in a row across the view. Among hundreds of red cells you find an occasional purple-stained white cell, about twice their diameter, and tiny platelets between them.</p>",
  "mistakes": [
   "All cells are about the same size. They range from about 1 µm (some bacteria) to about 100 µm (egg cells), and nerve fibres can be a metre long.",
   "You can see mitochondria clearly at 400×. They are about 0.5 to 1 µm wide, near the light limit, and appear as faint specks at best.",
   "Red blood cells have a nucleus. Mammalian red cells lose their nucleus as they mature; that is why they look pale in the middle.",
   "The cell wall and cell membrane are the same. Plants have both: the membrane is a thin oily skin around the cell, the wall a stiff cellulose box outside it."
  ],
  "quiz": [
   {
    "q": "What is the typical diameter of a human red blood cell?",
    "c": [
     "0.7 µm",
     "0.7 mm",
     "70 µm",
     "7 to 8 µm"
    ],
    "a": 3,
    "why": "Red blood cells are about 7 to 8 µm across and about 2 µm thick."
   },
   {
    "q": "Which part is found in plant cells but not animal cells?",
    "c": [
     "Nucleus",
     "Cell membrane",
     "Mitochondria",
     "Cell wall"
    ],
    "a": 3,
    "why": "Plant cells have a cellulose cell wall; animal cells do not."
   },
   {
    "q": "About how big is a typical cell nucleus?",
    "c": [
     "50 to 100 nm",
     "5 to 10 µm",
     "0.5 mm",
     "2 nm"
    ],
    "a": 1,
    "why": "Most nuclei are about 5 to 10 µm across."
   },
   {
    "q": "Which is hardest to see clearly with a light microscope?",
    "c": [
     "Chloroplasts",
     "Mitochondria",
     "Nucleus",
     "Cell wall"
    ],
    "a": 1,
    "why": "Mitochondria are about 0.5 to 1 µm wide, close to the 0.2 µm limit, and low in contrast."
   },
   {
    "q": "Where can you easily see chromosomes during division?",
    "c": [
     "In a red blood cell",
     "In salt crystals",
     "In a hair",
     "In an onion root tip"
    ],
    "a": 3,
    "why": "Root tips have many dividing cells, so condensed chromosomes are easy to find."
   }
  ]
 },
 {
  "id": "u6-04",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "intermediate",
  "title": "Bacteria",
  "idea": "<p>Most bacteria are about <b>0.5 to 5 µm</b> long, ten times smaller than a typical animal cell. They come in a few basic shapes: <b>cocci</b> (spheres), <b>bacilli</b> (rods), and <b>spirals</b> (curved or corkscrew shapes).</p><ul><li><i>Escherichia coli</i> (gut bacterium): a rod about 2 µm long and 0.5 to 1 µm wide.</li><li><i>Staphylococcus aureus</i>: spheres about 0.5 to 1 µm, in grape-like clusters.</li><li><i>Streptococcus</i>: spheres about 1 µm in chains.</li><li>Spirochetes such as <i>Treponema</i> and <i>Borrelia</i>: corkscrews only about 0.1 to 0.3 µm wide but 5 to 30 µm long; so thin that they are usually seen with darkfield.</li><li><i>Mycoplasma</i>: among the smallest free-living cells, about 0.2 to 0.3 µm, right at the light limit.</li><li>Giants: <i>Thiomargarita namibiensis</i> up to about 0.75 mm, and <i>Thiomargarita magnifica</i>, described in 2022, about 1 cm long, visible to the naked eye.</li></ul><p><b>Why bacteria look like dots at 40×.</b> With a 40× / 0.65 objective (400× total), a 1 µm coccus appears 0.4 mm wide, right at the eye's limit, and the lens resolves only about 0.5 µm, so the shape barely registers: you see a field of tiny dots. With a 100× / 1.25 oil objective (1000× total) the same coccus looks 1 mm wide and resolution is about 0.27 µm, so you can tell spheres from rods, see pairs, chains and clusters, and measure them. Internal detail is still out of reach, except large features like spores (tough resting forms, about 1 µm) and storage granules.</p><p>Bacteria are nearly transparent, so they are usually <b>stained</b>. The <b>Gram stain</b> (Hans Christian Gram, 1884) sorts them into two big groups: <b>Gram-positive</b> bacteria have a thick wall layer of peptidoglycan (a mesh of sugars and amino acids), about 20 to 80 nm, which traps the purple crystal violet dye; <b>Gram-negative</b> bacteria have a thin layer of a few nanometres plus an outer membrane, so the purple washes out with alcohol and they take up the pink counterstain, safranin. Live, unstained bacteria are best seen with phase contrast or darkfield, where you can watch them swim.</p><p><b>Flagella</b> (whip-like tails) are about 20 nm thick, ten times below the light limit; they are invisible in normal brightfield unless a special stain coats and thickens them. Pili, ribosomes and the cell wall's layers need electron microscopes.</p>",
  "visual": {
   "img": "img/gram.jpg",
   "caption": "Gram-stained Staphylococcus bacteria (purple, Gram-positive) seen with an oil-immersion objective. The scale bar is 10 µm; each sphere is about 1 µm across, in grape-like clusters."
  },
  "example": "<p>A yogurt smear stained with methylene blue under 100× oil (1000× total, field 0.2 mm) shows long rods of <i>Lactobacillus</i>, about 2 to 4 µm long, and chains of round <i>Streptococcus thermophilus</i> cells, about 1 µm each. At 1000× a 3 µm rod looks 3 mm long, easy to see; but at 400× with a 40× / 0.65 dry lens the same rods are blurred specks, and the chains merge into fuzzy lines.</p><p>Size check: about 100 <i>E. coli</i> cells laid end to end (2 µm each) span the 0.2 mm field of a 100× objective.</p>",
  "mistakes": [
   "Bacteria can be seen clearly at 400×. Their shape needs about 1000× with a high-NA oil objective; at 400× they look like dots.",
   "A bacterial flagellum shows in ordinary brightfield. At about 20 nm thick it is far below the light limit unless specially stained.",
   "Gram-negative means the stain failed. It means the bacteria have a thin wall and an outer membrane, so they lose the purple dye and show pink.",
   "All bacteria are microscopic. Thiomargarita magnifica reaches about 1 cm and can be seen by eye."
  ],
  "quiz": [
   {
    "q": "Typical bacteria are about:",
    "c": [
     "50 to 500 µm",
     "0.5 to 5 µm",
     "5 to 50 nm",
     "0.5 to 5 mm"
    ],
    "a": 1,
    "why": "Most bacteria fall in the 0.5 to 5 µm range."
   },
   {
    "q": "Why do bacteria look like dots at 400× with a 40×/0.65 objective?",
    "c": [
     "They are moving",
     "Oil is missing",
     "The stain is wrong",
     "They appear near the eye's limit and are only about two resolution units wide"
    ],
    "a": 3,
    "why": "A 1 µm cell is 0.4 mm in the view and the lens resolves about 0.5 µm, so shape barely shows."
   },
   {
    "q": "What colour are Gram-positive bacteria after the Gram stain?",
    "c": [
     "Pink",
     "Green",
     "Colourless",
     "Purple"
    ],
    "a": 3,
    "why": "Their thick peptidoglycan layer retains crystal violet, so they stay purple."
   },
   {
    "q": "About how thick is a bacterial flagellum?",
    "c": [
     "2 µm",
     "2 pm",
     "0.2 mm",
     "20 nm"
    ],
    "a": 3,
    "why": "Flagella are about 20 nm thick, ten times below the light microscope's limit."
   },
   {
    "q": "Which method shows thin, live spirochetes best?",
    "c": [
     "Darkfield",
     "Brightfield at 40×",
     "Naked eye",
     "Polarized light"
    ],
    "a": 0,
    "why": "Darkfield makes thin, unstained objects glow brightly against black."
   }
  ]
 },
 {
  "id": "u6-05",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "intermediate",
  "title": "Viruses",
  "idea": "<p>Viruses are packages of genetic material (DNA or RNA) wrapped in a protein shell called a <b>capsid</b>, sometimes inside a fatty <b>envelope</b>. They cannot copy themselves without a host cell. Most are <b>20 to 300 nm</b> across, so most are smaller than the 200 nm light limit.</p><ul><li>Smallest: circoviruses about 17 nm; parvoviruses about 18 to 26 nm.</li><li>Poliovirus: about 30 nm.</li><li>Influenza: about 80 to 120 nm, often roundish, sometimes long threads.</li><li>HIV: about 100 to 120 nm.</li><li>SARS-CoV-2 (the COVID-19 virus): about 60 to 140 nm, about 100 nm on average, with spike proteins sticking out about 20 nm.</li><li>Bacteriophage T4 (a virus that infects bacteria): head about 85 by 110 nm, with a tail about 100 nm long.</li><li>Tobacco mosaic virus (TMV): a rod 300 nm long and 18 nm wide. In 1939 it became the first virus ever seen, in an electron microscope.</li><li>Giant viruses: mimivirus about 400 nm capsid (about 750 nm with its fibres), pandoravirus about 1 µm long, pithovirus about 1.5 µm. These can be seen as specks with a light microscope.</li></ul><p><b>Why the light microscope fails.</b> A 100 nm virus is only half the 200 nm resolution limit. Even under the best oil objective it gives at most an unresolved blur spot, and unstained it has almost no contrast. If a virus carries a fluorescent label, a light microscope can <b>detect</b> it as a glowing spot about 250 nm wide, but cannot show its shape. Super-resolution methods (down to about 20 nm) can outline larger viruses.</p><p><b>Electron microscopes</b> show viruses well. In <b>negative staining</b>, a drop of virus is dried with a heavy-metal salt such as 2% uranyl acetate; the salt surrounds each particle, which shows pale against a dark background, revealing shape and surface detail of a few nanometres. <b>Cryo-electron microscopy</b> images viruses frozen in thin ice without stain; by averaging thousands of particles, scientists map capsids and spike proteins to near-atomic detail (about 0.3 nm or better).</p>",
  "visual": {
   "img": "img/phage.jpg",
   "caption": "Bacteriophages imaged by transmission electron microscopy (scale bar 100 nm). Each virus has a many-sided head holding its DNA and a tail it uses to inject the DNA into a bacterium."
  },
  "example": "<p>Compare sizes: a 100 nm SARS-CoV-2 particle is about 20 times smaller than a 2 µm <i>E. coli</i> bacterium and about 75 times smaller than a 7.5 µm red blood cell. About 10,000 such virus particles laid side by side would span 1 mm.</p><p>Through a 100× / 1.40 oil objective (resolution about 0.24 µm), that virus is less than half a resolution unit, so it can never appear as a shaped object. In a TEM at 100,000× it appears 10 mm wide on the screen, with its crown of spikes visible, which is where the name corona (crown) comes from.</p>",
  "mistakes": [
   "Viruses are just very small bacteria. Viruses are not cells; they are genetic material in a protein shell and must use a host cell to multiply.",
   "A powerful light microscope can show a virus's shape. Most viruses are below the 200 nm limit; only electron microscopes or super-resolution show their shape.",
   "All viruses are below the light limit. Giant viruses such as mimivirus (about 0.75 µm) and pandoravirus (about 1 µm) show as specks in a light microscope.",
   "Seeing a fluorescent dot means you have seen the virus's form. You have detected it, not resolved it; the dot's size comes from the Airy disk, not the virus."
  ],
  "quiz": [
   {
    "q": "Most viruses measure about:",
    "c": [
     "20 to 300 nm",
     "2 to 3 µm",
     "2 to 3 mm",
     "0.2 to 0.3 nm"
    ],
    "a": 0,
    "why": "The typical size range of viruses is about 20 to 300 nm."
   },
   {
    "q": "Why can't a normal light microscope show a flu virus's shape?",
    "c": [
     "At about 100 nm it is below the ~200 nm resolution limit",
     "It is too fast",
     "It is too dark",
     "Viruses dissolve in oil"
    ],
    "a": 0,
    "why": "Detail below about 200 nm cannot be resolved with visible light."
   },
   {
    "q": "What is negative staining?",
    "c": [
     "Staining with pink dye",
     "Using a phase ring",
     "Freezing the sample",
     "Surrounding particles with heavy-metal salt so they show pale on dark"
    ],
    "a": 3,
    "why": "The stain fills the background and outlines each particle for the TEM."
   },
   {
    "q": "Which virus was the first imaged by electron microscopy, in 1939?",
    "c": [
     "Tobacco mosaic virus",
     "Influenza",
     "HIV",
     "SARS-CoV-2"
    ],
    "a": 0,
    "why": "TMV rods, 300 by 18 nm, were imaged by electron microscopy in 1939."
   },
   {
    "q": "About how wide is a SARS-CoV-2 particle on average?",
    "c": [
     "10 µm",
     "100 nm",
     "1 nm",
     "1 mm"
    ],
    "a": 1,
    "why": "Particles are about 60 to 140 nm, roughly 100 nm on average."
   }
  ]
 },
 {
  "id": "u6-06",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "advanced",
  "title": "Organelles and big molecules",
  "idea": "<p>Inside cells are <b>organelles</b> (small working parts, each with a job) and the large molecules that build them. Most of them lie below the light microscope's 200 nm limit, which is why electron microscopes opened up cell biology in the 1950s.</p><ul><li><b>Mitochondria</b> (they make most of the cell's usable energy): about 0.5 to 1 µm wide and 1 to several µm long, sometimes forming long branching networks. Inside are folded inner membranes called <b>cristae</b>, spaced tens of nanometres apart, visible only by electron microscopy.</li><li><b>Nucleus</b>: about 5 to 10 µm, with a double membrane pierced by <b>nuclear pores</b> about 100 to 120 nm across.</li><li><b>Chloroplasts</b>: about 3 to 10 µm, holding stacks of membrane discs (thylakoids) only tens of nanometres thick.</li><li><b>Lysosomes</b> and other small sacs (vesicles): about 0.05 to 1 µm.</li><li><b>Cell membrane</b>: about 7 to 10 nm thick, a double layer of fatty molecules (the lipid bilayer) with proteins in it.</li><li><b>Ribosomes</b> (the machines that build proteins): about 25 to 30 nm in cells like ours, about 20 nm in bacteria. A cell has millions.</li><li><b>Cytoskeleton</b> fibres: microtubules about 25 nm wide, intermediate filaments about 10 nm, actin filaments about 7 nm.</li><li><b>Proteins</b>: mostly about 2 to 10 nm. Haemoglobin (carries oxygen in red cells) is about 5.5 nm; green fluorescent protein is a barrel about 2.4 nm wide and 4.2 nm long.</li><li><b>DNA</b>: the double helix is about 2 nm wide, with each base pair (one rung of the ladder) 0.34 nm above the next and one full twist about 3.4 nm. Stretched out, the DNA in one human cell would be about 2 m long.</li></ul><p><b>What each instrument shows.</b> A light microscope shows mitochondria as specks or threads and, with fluorescent labels, can show where specific molecules are, though not their shapes. Super-resolution can show the hollow ring of a nuclear pore and the bands of a mitochondrion. The TEM shows membranes, cristae, ribosomes as dark dots, and filaments. <b>Cryo-electron tomography</b> (tilting a frozen cell section in the beam and combining views into 3D) shows molecular machines in place. Cryo-EM of purified molecules has reached about 0.12 nm, enough to see individual atoms in a well-behaved protein.</p>",
  "visual": {
   "img": "img/mito.jpg",
   "caption": "A mitochondrion imaged by transmission electron microscopy. The outer membrane, and the folded inner membranes (cristae) spaced only tens of nanometres apart, are far below what light can resolve."
  },
  "example": "<p>Scale check inside one cell: a mitochondrion about 0.7 µm wide is about 28 ribosomes (25 nm each) across. A nuclear pore (about 110 nm) could fit about four ribosomes in a row. A protein of 5 nm is 5 times smaller than a ribosome, and DNA at 2 nm is narrower still.</p><p>Under a 100× / 1.40 oil objective, a 0.7 µm mitochondrion is only about three resolution units wide (0.7 ÷ 0.24), so it appears as a short fuzzy rod with no inside detail. In a TEM section at 30,000×, the same mitochondrion appears 21 mm wide on the screen, and its cristae are sharp.</p>",
  "mistakes": [
   "Ribosomes can be seen with a good light microscope. At 20 to 30 nm they are ten times below the light limit; they appear as dots only in electron micrographs.",
   "DNA is too thin to image at all. Its 2 nm width is easily resolved by TEM, AFM and STM; fluorescent stains also show where DNA is in cells.",
   "Every organelle is smaller than 0.2 µm. Nuclei, chloroplasts and large mitochondria are micrometres in size and visible by light; their inner structure is not.",
   "Proteins are much bigger than DNA's width. Many proteins are 2 to 10 nm, similar to or larger than the 2 nm helix width, but much shorter than the DNA strand's length."
  ],
  "quiz": [
   {
    "q": "About how wide are mitochondria?",
    "c": [
     "0.5 to 1 µm",
     "5 to 10 µm",
     "5 to 10 nm",
     "0.5 to 1 mm"
    ],
    "a": 0,
    "why": "Mitochondria are typically about 0.5 to 1 µm wide and longer than they are wide."
   },
   {
    "q": "About how big is a ribosome in a human cell?",
    "c": [
     "25 to 30 nm",
     "2.5 µm",
     "0.25 nm",
     "250 nm"
    ],
    "a": 0,
    "why": "Eukaryotic ribosomes are about 25 to 30 nm."
   },
   {
    "q": "The DNA double helix is about how wide?",
    "c": [
     "20 nm",
     "2 µm",
     "0.2 nm",
     "2 nm"
    ],
    "a": 3,
    "why": "The DNA double helix is about 2 nm wide."
   },
   {
    "q": "Which method shows molecular machines in place inside frozen cells in 3D?",
    "c": [
     "Cryo-electron tomography",
     "Brightfield",
     "Hand lens",
     "Polarized light"
    ],
    "a": 0,
    "why": "Cryo-ET tilts a frozen sample in the beam and reconstructs a 3D volume."
   },
   {
    "q": "Most proteins measure about:",
    "c": [
     "2 to 10 nm",
     "2 to 10 µm",
     "0.2 to 1 pm",
     "2 to 10 mm"
    ],
    "a": 0,
    "why": "Typical proteins are a few nanometres; haemoglobin is about 5.5 nm."
   }
  ]
 },
 {
  "id": "u6-07",
  "unit": 6,
  "unitName": "What you can see at each level",
  "level": "advanced",
  "title": "Atoms",
  "idea": "<p>Atoms are the building blocks of all matter, about <b>0.1 to 0.3 nm</b> across (1 to 3 ångströms). Hydrogen, the smallest, is about 0.1 nm; most atoms in solids sit about 0.2 to 0.3 nm apart. For scale: carbon atoms in graphite sit about 0.14 nm apart along a bond, so about 7 million of them in a row would span just 1 mm.</p><p>An atom is mostly empty space: a tiny central <b>nucleus</b> about 100,000 times smaller than the atom, surrounded by a cloud of electrons. What microscopes see as an atom is that <b>electron cloud</b>, not a solid ball, and an atom has no sharp edge, so its size depends on how it is measured.</p><p>Useful spacings: the carbon-carbon bond in graphene and graphite is 0.142 nm; in diamond, 0.154 nm. Gold atoms sit 0.288 nm apart. The silicon crystal's repeating cube is 0.543 nm. These are what atom-scale images show.</p><p><b>Instruments that see atoms:</b></p><ul><li><b>Scanning tunnelling microscope (STM)</b>: maps electron tunnelling current over a conducting surface, resolving atoms about 0.1 nm apart side to side and height changes of about 1 pm. In 1989 Don Eigler and Erhard Schweizer at IBM moved 35 xenon atoms one by one with an STM tip to spell IBM.</li><li><b>Atomic force microscope (AFM)</b>: with special tips, images atoms and even the bonds inside single molecules.</li><li><b>Aberration-corrected TEM and STEM</b> (scanning TEM, which scans a focused electron beam through a thin sample): resolve columns of atoms about 0.05 nm apart. Heavier atoms scatter more and look brighter, so you can tell elements apart.</li><li><b>Electron ptychography</b>: in 2021 it reached instrumental blurring under 20 pm, so sharp that the remaining blur is the atoms' own heat jiggling.</li><li><b>Atom probe tomography</b>: evaporates atoms from a needle tip one by one and identifies each by mass, rebuilding a 3D map of where each atom was.</li></ul><p>Light microscopes cannot see atoms: an atom is about 2000 times smaller than the light limit. All atomic images are measurements turned into pictures, often shown with false colour.</p>",
  "visual": {
   "img": "img/graphite_stm.jpg",
   "caption": "Atoms on a graphite surface imaged by scanning tunnelling microscopy (scale bar 0.5 nm). Each bright bump is the electron cloud of surface carbon atoms; the regular pattern repeats about every 0.25 nm."
  },
  "example": "<p>In an STM image of graphite, the bright spots form a triangular pattern repeating every 0.246 nm. That is larger than the 0.142 nm bond length because, owing to how the layers stack, the STM shows mostly every other surface atom. A 2 nm × 2 nm scan shows about 75 bright spots.</p><p>In aberration-corrected STEM of a gold nanoparticle, columns of gold atoms appear as bright dots about 0.2 to 0.3 nm apart, against a darker carbon support film whose light atoms scatter far less.</p>",
  "mistakes": [
   "Atoms look like tiny shiny balls. Instruments map electron clouds and currents; colours and shading in atom images are added.",
   "A strong enough light microscope could show atoms. Atoms are about 2000 times smaller than the ~200 nm light limit; no lens can overcome that with visible light.",
   "STM images show every atom equally. What appears depends on the electron states at the surface; in graphite only about half the atoms stand out.",
   "Atoms are solid all the way through. The nucleus is about 100,000 times smaller than the atom; the rest is an electron cloud."
  ],
  "quiz": [
   {
    "q": "Atoms are about how wide?",
    "c": [
     "1 to 3 µm",
     "1 to 3 nm",
     "10 to 30 pm",
     "0.1 to 0.3 nm"
    ],
    "a": 3,
    "why": "Atoms are about 1 to 3 Å, which is 0.1 to 0.3 nm."
   },
   {
    "q": "What is the carbon-carbon bond length in graphene?",
    "c": [
     "1.42 nm",
     "0.142 nm",
     "14.2 pm",
     "0.0142 nm"
    ],
    "a": 1,
    "why": "The C-C bond in graphene and graphite is 0.142 nm (1.42 Å)."
   },
   {
    "q": "Who spelled IBM with 35 xenon atoms using an STM, and when?",
    "c": [
     "Binnig and Rohrer, 1981",
     "Ruska and Knoll, 1931",
     "Eigler and Schweizer, 1989",
     "Zernike, 1953"
    ],
    "a": 2,
    "why": "Don Eigler and Erhard Schweizer moved xenon atoms on nickel in 1989."
   },
   {
    "q": "Which instrument identifies each atom by mass and builds a 3D map?",
    "c": [
     "Stereo microscope",
     "Phase contrast",
     "Atom probe tomography",
     "Darkfield"
    ],
    "a": 2,
    "why": "Atom probe tomography field-evaporates atoms and identifies them by mass-to-charge ratio."
   },
   {
    "q": "In the 2021 ptychography record, what limited the remaining blur?",
    "c": [
     "The atoms' own thermal vibration",
     "Dirty lenses",
     "The eyepiece",
     "Lack of magnification"
    ],
    "a": 0,
    "why": "With instrumental blur under 20 pm, the atoms' thermal jiggling became the main limit."
   }
  ]
 }
]);
