// Original starter style kits. Every color pair is checked by tests/unit/color.test.mjs
// (the renderer also auto-fixes contrast, but the kits are built to pass on their own).
// Extra variants for the 3 research target groups: trades, lawn/cleaning/pressure, food.

const kit = (o) => ({
  builtIn: true, spacing: 'normal', radius: 8, button: 'solid', shadow: 1, imageTreatment: 'rounded', headingCase: 'none', headingWeight: 700,
  ...o,
});

export const STARTER_KITS = [
  // ---- Trades: HVAC / plumbing / electrical ----
  kit({ id: 'k-trade-steel', name: 'Steel & Signal', category: 'hvac', note: 'Trust blue with a bright amber call button. Built for HVAC.',
    palette: { primary: '#0B4F8A', secondary: '#0F172A', accent: '#F2A900', bg: '#FFFFFF', surface: '#F2F5F9', text: '#0F172A', muted: '#475569' },
    fonts: { heading: 'Archivo', body: 'Inter' }, radius: 6, shadow: 2, ctaRole: 'accent' }),
  kit({ id: 'k-trade-navy', name: 'Navy Pipe', category: 'plumbing', note: 'Deep navy and clean water blue. Built for plumbers.',
    palette: { primary: '#123C69', secondary: '#0B2440', accent: '#38B6FF', bg: '#FBFCFE', surface: '#EEF3F8', text: '#0B2440', muted: '#4A5B6E' },
    fonts: { heading: 'Montserrat', body: 'Source Sans 3' }, radius: 10, shadow: 1, ctaRole: 'primary' }),
  kit({ id: 'k-trade-volt', name: 'Live Wire', category: 'electrical', note: 'High-contrast black and safety yellow. Built for electricians.',
    palette: { primary: '#111111', secondary: '#2A2A2A', accent: '#FFC400', bg: '#FFFFFF', surface: '#F6F6F1', text: '#111111', muted: '#4B4B4B' },
    fonts: { heading: 'Oswald', body: 'Inter' }, radius: 2, button: 'sharp', shadow: 0, headingCase: 'upper', ctaRole: 'accent' }),
  kit({ id: 'k-trade-ember', name: 'Ember Response', category: 'hvac', note: 'Urgent red for 24/7 emergency service.',
    palette: { primary: '#B3261E', secondary: '#1C1C1C', accent: '#FFB4A9', bg: '#FFFFFF', surface: '#F7F3F2', text: '#1C1C1C', muted: '#5C5352' },
    fonts: { heading: 'Barlow Condensed', body: 'Public Sans' }, radius: 4, shadow: 2, headingCase: 'upper', ctaRole: 'primary' }),

  // ---- Lawn, landscaping, cleaning, pressure washing ----
  kit({ id: 'k-lawn', name: 'Fresh Cut', category: 'lawn', note: 'Grass green with a lime highlight. Friendly rounded buttons.',
    palette: { primary: '#2F6B2F', secondary: '#1E3A1E', accent: '#C5E063', bg: '#FAFBF6', surface: '#EDF2E4', text: '#1B2A1B', muted: '#4A5A48' },
    fonts: { heading: 'Outfit', body: 'Nunito Sans' }, radius: 14, button: 'pill', ctaRole: 'primary' }),
  kit({ id: 'k-lawn-earth', name: 'Stone & Soil', category: 'lawn', note: 'Warm earth tones for landscaping and hardscape.',
    palette: { primary: '#6B4F2A', secondary: '#2E3B2C', accent: '#9DB26B', bg: '#FBF8F3', surface: '#F1EADF', text: '#2A241C', muted: '#5F5446' },
    fonts: { heading: 'Fraunces', body: 'Work Sans' }, radius: 6, imageTreatment: 'frame', ctaRole: 'primary' }),
  kit({ id: 'k-clean', name: 'Spotless', category: 'cleaning', note: 'Crisp teal and lots of white space.',
    palette: { primary: '#0E7490', secondary: '#0B2530', accent: '#7DD3E8', bg: '#FFFFFF', surface: '#EFF8FA', text: '#0B2530', muted: '#3F5964' },
    fonts: { heading: 'Sora', body: 'DM Sans' }, radius: 16, button: 'pill', spacing: 'airy', ctaRole: 'primary' }),
  kit({ id: 'k-clean-linen', name: 'Linen', category: 'cleaning', note: 'Soft plum and blush for home cleaning and maid services.',
    palette: { primary: '#5B4B8A', secondary: '#241F33', accent: '#F4C6D7', bg: '#FFFDFB', surface: '#F6F1F4', text: '#241F33', muted: '#5A5468' },
    fonts: { heading: 'Josefin Sans', body: 'Karla' }, radius: 12, button: 'pill', spacing: 'airy', ctaRole: 'primary' }),
  kit({ id: 'k-pressure', name: 'Hydro Blast', category: 'pressure', note: 'Bold blue with a bright spray accent.',
    palette: { primary: '#0057B8', secondary: '#0A1F33', accent: '#00C2FF', bg: '#F7FAFD', surface: '#E8F0F8', text: '#0A1F33', muted: '#44566B' },
    fonts: { heading: 'Space Grotesk', body: 'Inter' }, radius: 4, shadow: 2, ctaRole: 'primary' }),

  // ---- Restaurants and food trucks ----
  kit({ id: 'k-resto-warm', name: 'Hearth', category: 'restaurant', note: 'Warm brick red and cream, classic and cozy.',
    palette: { primary: '#9B2C1F', secondary: '#2B1A14', accent: '#E8A33D', bg: '#FFF9F2', surface: '#F7EBDD', text: '#2B1A14', muted: '#6A5246' },
    fonts: { heading: 'Playfair Display', body: 'Lato' }, radius: 8, ctaRole: 'primary' }),
  kit({ id: 'k-resto-smoke', name: 'Smokehouse', category: 'restaurant', note: 'Charcoal and flame orange for BBQ, grills and seafood.',
    palette: { primary: '#1F1F1F', secondary: '#3A2E28', accent: '#E25822', bg: '#F4EFE8', surface: '#E9E1D6', text: '#1A1A1A', muted: '#4F463F' },
    fonts: { heading: 'Anton', body: 'Rubik' }, radius: 4, headingCase: 'upper', headingWeight: 400, ctaRole: 'accent' }),
  kit({ id: 'k-foodtruck', name: 'Street Eats', category: 'foodtruck', note: 'Loud, happy and easy to read on a phone in the sun.',
    palette: { primary: '#C2401C', secondary: '#0F7B79', accent: '#FFC914', bg: '#FFFFFF', surface: '#FFF6E5', text: '#1D1D1D', muted: '#4D4D4D' },
    fonts: { heading: 'Bebas Neue', body: 'Rubik' }, radius: 12, button: 'pill', headingWeight: 400, ctaRole: 'accent' }),

  // ---- Other categories ----
  kit({ id: 'k-salon', name: 'Velvet Chair', category: 'salon', note: 'Black, cream and soft gold. Calm and upscale.',
    palette: { primary: '#1A1A1A', secondary: '#3B302A', accent: '#C9A27E', bg: '#FAF7F4', surface: '#F0EAE4', text: '#1A1A1A', muted: '#5E5650' },
    fonts: { heading: 'DM Serif Display', body: 'Manrope' }, radius: 0, button: 'outline', shadow: 0, spacing: 'airy', headingWeight: 400, ctaRole: 'primary' }),
  kit({ id: 'k-barber', name: 'Fade & Line', category: 'salon', note: 'Barber-pole red and navy on warm paper.',
    palette: { primary: '#8E1B1B', secondary: '#0D2238', accent: '#D9C7A7', bg: '#F5F2EC', surface: '#EAE4D9', text: '#141414', muted: '#4D4840' },
    fonts: { heading: 'Bebas Neue', body: 'Lato' }, radius: 2, button: 'sharp', headingWeight: 400, ctaRole: 'primary' }),
  kit({ id: 'k-auto', name: 'Torque', category: 'auto', note: 'Garage red and graphite. Strong and direct.',
    palette: { primary: '#C1121F', secondary: '#111827', accent: '#F77F00', bg: '#FFFFFF', surface: '#F3F4F6', text: '#111827', muted: '#4B5563' },
    fonts: { heading: 'Barlow Condensed', body: 'Inter' }, radius: 4, shadow: 2, headingCase: 'upper', ctaRole: 'primary' }),
  kit({ id: 'k-church', name: 'Sanctuary', category: 'church', note: 'Quiet blue and warm gold. Welcoming and clear.',
    palette: { primary: '#3D4F7C', secondary: '#22263A', accent: '#C8A96A', bg: '#FDFCF9', surface: '#F3F0E8', text: '#22263A', muted: '#55596B' },
    fonts: { heading: 'Lora', body: 'Source Sans 3' }, radius: 10, spacing: 'airy', ctaRole: 'primary' }),
  kit({ id: 'k-retail', name: 'Shop Front', category: 'retail', note: 'Terracotta and ink for boutiques and gift shops.',
    palette: { primary: '#2D2A32', secondary: '#5C4D4A', accent: '#E07A5F', bg: '#FFFCF7', surface: '#F6EFE6', text: '#2D2A32', muted: '#5C5660' },
    fonts: { heading: 'Poppins', body: 'Karla' }, radius: 12, imageTreatment: 'rounded', ctaRole: 'primary' }),
  kit({ id: 'k-contractor', name: 'Build Line', category: 'contractor', note: 'Slate with construction yellow, square and solid.',
    palette: { primary: '#1F2937', secondary: '#374151', accent: '#EAB308', bg: '#FFFFFF', surface: '#F4F4F2', text: '#111827', muted: '#4B5563' },
    fonts: { heading: 'Roboto Slab', body: 'Public Sans' }, radius: 0, button: 'sharp', shadow: 1, imageTreatment: 'frame', ctaRole: 'accent' }),
  kit({ id: 'k-fitness', name: 'Pulse', category: 'fitness', note: 'Black and electric lime. High energy.',
    palette: { primary: '#111111', secondary: '#1F1F1F', accent: '#C6FF00', bg: '#FFFFFF', surface: '#F2F2F2', text: '#111111', muted: '#4A4A4A' },
    fonts: { heading: 'Anton', body: 'Inter' }, radius: 0, button: 'sharp', headingCase: 'upper', headingWeight: 400, ctaRole: 'accent' }),
  kit({ id: 'k-pro', name: 'Counsel', category: 'professional', note: 'Navy and sky. Calm, trustworthy, easy to scan.',
    palette: { primary: '#1E3A5F', secondary: '#14213D', accent: '#8FB3D9', bg: '#FFFFFF', surface: '#F2F5F9', text: '#14213D', muted: '#4A5568' },
    fonts: { heading: 'Bitter', body: 'Inter' }, radius: 6, ctaRole: 'primary' }),

  // ---- Lane's own brand ----
  kit({ id: 'k-afs', name: 'AbstractFlowState', category: 'professional', note: 'Lane\'s own brand: black, white and brushed silver. For your own site and portfolio.',
    palette: { primary: '#E4E7EA', secondary: '#141414', accent: '#BCC2C9', bg: '#050505', surface: '#0F0F0F', text: '#FFFFFF', muted: '#BEC3CA' },
    fonts: { heading: 'Unbounded', body: 'Manrope' }, radius: 0, button: 'sharp', shadow: 0, imageTreatment: 'frame', headingWeight: 600, silver: true, ctaRole: 'primary' }),
];
export const starterById = id => STARTER_KITS.find(k => k.id === id);
