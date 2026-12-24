import type { Faq, Service } from '@/types';

/** Proposed service list. Add, remove or reorder entries here and the whole site follows. */
const quoteFaq: Faq = {
  question: 'What do you need from me to prepare a quotation?',
  answer: 'Rough dimensions, a few photographs and your postcode are enough to start the conversation. You can add all of them on the Request a Quote page.',
};

export const services: Service[] = [
  {
    slug: 'kitchen-solutions', title: 'Kitchen Solutions', category: 'Kitchens',
    short: 'Fitted kitchens planned around how you cook, gather and store.',
    intro: 'A kitchen that works as hard as it looks good.',
    description: [
      'The best kitchens are decided long before the cabinets arrive. We start with how the room is used, where the light falls and what needs to be within reach, then build the layout from there.',
      'Cabinetry, worktops, splashbacks and lighting are considered together, so the finished room reads as one piece of work.',
    ],
    benefits: [
      { title: 'Layout before looks', text: 'Working routes, storage and sockets are settled first, so the room is easy to use every day.' },
      { title: 'Made to the room', text: 'Units are planned to your walls and ceiling line, including the awkward corners.' },
      { title: 'Materials you can live with', text: 'We talk through how each surface wears, cleans and ages before you choose.' },
      { title: 'One joined-up finish', text: 'Lighting, handles, panels and worktops are specified as a set.' },
    ],
    image: 'kitchen-oak', gallery: ['kitchen-marble', 'kitchen-walnut', 'kitchen-shaker', 'kitchen-black'],
    faqs: [
      quoteFaq,
      { question: 'Can you work with my existing layout?', answer: 'Yes. Keeping plumbing and electrics where they are is often sensible. We will talk through what moves are worthwhile and what they involve.' },
      { question: 'Can I choose my own appliances?', answer: 'Yes. Share the models you have in mind early so housings, ventilation and services can be planned around them.' },
    ],
  },
  {
    slug: 'bespoke-wardrobes', title: 'Bespoke Wardrobes', category: 'Wardrobes',
    short: 'Floor-to-ceiling storage, fitted to the millimetre.',
    intro: 'Calm bedrooms begin with somewhere for everything to go.',
    description: [
      'A fitted wardrobe uses the full height and width of a room, including sloping ceilings and chimney recesses that freestanding furniture leaves empty.',
      'Inside, the mix of hanging, shelves and drawers follows what you actually own. Outside, doors and finishes are chosen to sit quietly with the room.',
    ],
    benefits: [
      { title: 'Every centimetre used', text: 'Alcoves, eaves and high ceilings become useful storage.' },
      { title: 'Planned from the inside', text: 'Hanging lengths, drawers and shelves follow your belongings.' },
      { title: 'Doors to suit the room', text: 'Hinged, sliding or open, in painted, timber or glazed finishes.' },
      { title: 'Light where it helps', text: 'Integrated lighting makes deep wardrobes easy to use.' },
    ],
    image: 'wardrobe-light', gallery: ['wardrobe-dark', 'niche-storage', 'timber-doors', 'bedroom-dark'],
    faqs: [
      quoteFaq,
      { question: 'Can you fit wardrobes under a sloping ceiling?', answer: 'Yes. Sloping and uneven ceilings are one of the best reasons to choose fitted furniture over freestanding.' },
      { question: 'Hinged or sliding doors?', answer: 'Sliding doors suit narrow rooms because nothing swings into the space. Hinged doors give full access to the interior at once. We can plan either.' },
    ],
  },
  {
    slug: 'interior-design', title: 'Interior Design', category: 'Interiors',
    short: 'Rooms with a clear idea behind them, from plan to finish.',
    intro: 'Rooms that feel settled the day you move in.',
    description: [
      'Interior design brings the separate decisions in a home into one direction: layout, joinery, wall finishes, flooring, lighting and colour.',
      'We help you narrow the options, see how materials work together and carry the idea through to the final fitting.',
    ],
    benefits: [
      { title: 'A single direction', text: 'Colour, texture and light are chosen as a palette, not one at a time.' },
      { title: 'Joinery that belongs', text: 'Media walls, panelling and shelving are designed with the room.' },
      { title: 'Practical choices', text: 'Finishes are matched to children, pets, sunlight and daily use.' },
      { title: 'Design meets build', text: 'What is drawn is planned with installation in mind from the start.' },
    ],
    image: 'living-sage', gallery: ['living-open', 'living-warm', 'lounge-green', 'dining-concrete'],
    faqs: [
      quoteFaq,
      { question: 'Can you help with just one room?', answer: 'Yes. A single room is a good place to start, and the ideas can carry through to the rest of the home later.' },
      { question: 'Can we keep some of our existing furniture?', answer: 'Of course. Tell us which pieces are staying and the scheme is built around them.' },
    ],
  },
  {
    slug: 'glazing-solutions', title: 'Glazing Solutions', category: 'Glazing',
    short: 'Larger openings, slimmer frames and rooms full of daylight.',
    intro: 'Bring the daylight further in.',
    description: [
      'Glass changes a house more than almost anything else. A wider opening or a glazed gable can turn a dark room into the one everyone gathers in.',
      'We consider orientation, privacy, heat and structure alongside appearance, so the result is comfortable as well as striking.',
    ],
    benefits: [
      { title: 'Light, planned', text: 'Openings are positioned for daylight through the whole day.' },
      { title: 'Clean sightlines', text: 'Frame positions are aligned with floors, ceilings and views.' },
      { title: 'Comfort considered', text: 'Glass specification is discussed with warmth, glare and privacy in mind.' },
      { title: 'Inside and out together', text: 'Thresholds, reveals and finishes are detailed on both sides.' },
    ],
    image: 'corner-glazing', gallery: ['living-glazed', 'house-garden', 'glazed-wall', 'bedroom-doors'],
    faqs: [
      quoteFaq,
      { question: 'Will I need planning permission?', answer: 'It depends on the property and the change. Some work falls under permitted development, but listed buildings and conservation areas have their own rules. Check with your local planning authority before work begins.' },
      { question: 'Can glazing be added to an older house?', answer: 'Often, yes. The structure around the opening needs to be assessed first, and that forms part of the early planning.' },
    ],
  },
  {
    slug: 'modern-shutters', title: 'Modern Shutters', category: 'Other Projects',
    short: 'Privacy, shade and security with a clean, fitted look.',
    intro: 'Control the light. Keep the view.',
    description: [
      'Shutters do several jobs at once. They soften strong sun, give privacy without losing daylight and, on external openings, add a layer of protection.',
      'Each opening is measured individually so panels, slats and housings sit neatly within it.',
    ],
    benefits: [
      { title: 'Measured per opening', text: 'Older houses are rarely square. Each shutter is sized to its own frame.' },
      { title: 'Light on your terms', text: 'Adjust for privacy, glare or an open view.' },
      { title: 'Inside or outside', text: 'Options for windows, doors, garages and shopfronts.' },
      { title: 'Finishes that blend', text: 'Colours are chosen to work with existing frames and façades.' },
    ],
    image: 'shutters-room', gallery: ['shutters-window', 'garages', 'bath-marble'],
    faqs: [
      quoteFaq,
      { question: 'Are shutters suitable for bay windows?', answer: 'Yes. Bays are measured section by section so the panels follow the angles of the window.' },
      { question: 'Do you fit shutters for garages and shops?', answer: 'Tell us about the opening and how it is used, and we will advise on what is suitable.' },
    ],
  },
  {
    slug: 'garage-roofing', title: 'Garage Roofing', category: 'Construction',
    short: 'Sound, watertight roofs for single garages and garage blocks.',
    intro: 'A dry garage, and one less thing to worry about.',
    description: [
      'Garage roofs take the weather for years without much attention. When they begin to leak, the cause is often in the detail: edges, joints, falls and drainage.',
      'We look at the whole roof, explain what we find and set out the options clearly, from repair to replacement.',
    ],
    benefits: [
      { title: 'Cause before cure', text: 'Drainage, decking and edges are checked, not only the surface.' },
      { title: 'Clear options', text: 'Repair and replacement are explained side by side.' },
      { title: 'Single or multiple', text: 'Suitable for individual garages and shared blocks.' },
      { title: 'Tidy to finish', text: 'Edges, trims and clearance are part of the job.' },
    ],
    image: 'roofing', gallery: ['garages', 'roof-brick', 'joiner'],
    faqs: [
      quoteFaq,
      { question: 'My garage roof may contain asbestos. What should I do?', answer: 'Do not drill, break or disturb it. Older cement sheets can contain asbestos and need to be assessed before any work is planned. Mention it in your enquiry.' },
      { question: 'Can you quote for a block of garages?', answer: 'Yes. Let us know how many garages there are, their approximate size and who manages the site.' },
    ],
  },
  {
    slug: 'construction', title: 'Construction', category: 'Construction',
    short: 'Extensions, alterations and building work, carefully managed.',
    intro: 'The groundwork for everything that follows.',
    description: [
      'Good interiors depend on good building. Walls that are true, openings in the right place and services planned early make every later stage easier.',
      'We help shape the scope at the outset, so structural work, glazing and interior finishes are sequenced in a sensible order.',
    ],
    benefits: [
      { title: 'A clear scope', text: 'What is included, and what is not, is written down before work starts.' },
      { title: 'Sensible sequencing', text: 'Building, glazing and fit-out are planned as one programme.' },
      { title: 'Regular updates', text: 'You know what is happening this week and what comes next.' },
      { title: 'Finish in mind', text: 'Structural decisions are made with the final room in view.' },
    ],
    image: 'renovation', gallery: ['joiner', 'plans', 'scaffold', 'house-cedar'],
    faqs: [
      quoteFaq,
      { question: 'Do I need drawings before I contact you?', answer: 'No. If you have drawings, share them. If you only have an idea, that is a fine place to start.' },
      { question: 'Can you combine building work with the interior?', answer: 'Yes. Planning construction, glazing and interior work together usually avoids doing things twice.' },
    ],
  },
  {
    slug: 'storage-solutions', title: 'Storage Solutions', category: 'Interiors',
    short: 'Shelving, media walls and joinery that keep rooms clear.',
    intro: 'Less on show. More room to live.',
    description: [
      'Well-planned storage changes how a home feels. Alcoves, hallways, landings and the space under the stairs can all carry more than they do now.',
      'We design joinery that suits the architecture of the room, so storage looks as though it was always meant to be there.',
    ],
    benefits: [
      { title: 'Finds hidden space', text: 'Under stairs, over doors and around chimney breasts.' },
      { title: 'Open and closed', text: 'A balance of display shelving and doors keeps rooms calm.' },
      { title: 'Cables out of sight', text: 'Media walls are planned with power and ventilation built in.' },
      { title: 'Built for the load', text: 'Shelves are sized for what they will actually hold.' },
    ],
    image: 'shelving-room', gallery: ['bookcase', 'media-wall', 'desk-shelf', 'niche-storage'],
    faqs: [
      quoteFaq,
      { question: 'Can you build around a chimney breast?', answer: 'Yes. Alcoves on either side of a chimney breast are among the most useful places for fitted storage.' },
      { question: 'Can storage be combined with a media wall?', answer: 'Yes. Screen, shelving, cupboards and cable routes can all be planned in one piece of joinery.' },
    ],
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);
