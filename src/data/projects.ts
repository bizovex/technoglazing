import type { Project, ProjectCategory } from '@/types';

export const projectCategories: ('All Projects' | ProjectCategory)[] = [
  'All Projects', 'Kitchens', 'Wardrobes', 'Interiors', 'Glazing', 'Construction', 'Other Projects',
];

/**
 * SAMPLE CONTENT. These entries use stock photography to demonstrate the layout and are
 * labelled "Demonstration" across the site. Replace them with real projects and set isSample: false.
 */
export const projects: Project[] = [
  {
    slug: 'glazed-gable-house', title: 'The Glazed Gable', category: 'Glazing', service: 'glazing-solutions',
    summary: 'A full-height glazed gable opening a living space to the garden.',
    brief: 'Give a deep, dark plan a focal point and a real connection with the garden.',
    approach: 'One tall glazed gable, divided by slim dark mullions, brings daylight to the back of the room and frames the trees beyond.',
    features: ['Full-height glazed gable', 'Double entrance doors', 'Oak rafters left exposed', 'Low planting and path lighting'],
    image: 'gable-exterior', gallery: ['gable-interior', 'corner-glazing', 'glazed-wall'],
    video: { src: '/media/walkthrough.mp4', poster: 'gable-exterior' }, isSample: true,
  },
  {
    slug: 'smoked-oak-kitchen', title: 'Smoked Oak Kitchen', category: 'Kitchens', service: 'kitchen-solutions',
    summary: 'Dark ribbed cabinetry balanced by warm oak and brass.',
    brief: 'A kitchen for entertaining that does not feel like a workspace.',
    approach: 'Tall units are gathered along one wall so the island can stay clear. Ribbed fronts add shadow without adding clutter.',
    features: ['Ribbed island front', 'Glazed display cabinet', 'Concealed task lighting', 'Slim timber worktop'],
    image: 'kitchen-dark-oak', gallery: ['kitchen-walnut', 'kitchen-black', 'kitchen-marble'], isSample: true,
  },
  {
    slug: 'the-dressing-room', title: 'The Dressing Room', category: 'Wardrobes', service: 'bespoke-wardrobes',
    summary: 'Open walnut storage with light built into every shelf.',
    brief: 'Turn a spare room into a dressing room for two.',
    approach: 'Open bays keep everything visible. Integrated lighting gives an even glow and removes the need for a bright ceiling fitting.',
    features: ['Open hanging bays', 'Integrated shelf lighting', 'Central drawer units', 'Dark timber finish'],
    image: 'wardrobe-dark', gallery: ['wardrobe-light', 'niche-storage', 'timber-doors'], isSample: true,
  },
  {
    slug: 'garden-pavilion', title: 'Garden Pavilion', category: 'Construction', service: 'construction',
    summary: 'A single-storey living pavilion set beneath a mature tree.',
    brief: 'Add living space while keeping the garden at the centre of the house.',
    approach: 'The new volume stays low and opens fully on one side, so the tree remains the first thing you see.',
    features: ['Corner opening glazing', 'Timber and dark cladding', 'Level threshold', 'Evening lighting scheme'],
    image: 'house-dusk', gallery: ['garden-room', 'terrace-night', 'living-glazed'], isSample: true,
  },
  {
    slug: 'long-room', title: 'The Long Room', category: 'Interiors', service: 'interior-design',
    summary: 'A calm, low-lying living space in natural tones.',
    brief: 'Bring warmth to a large open-plan room.',
    approach: 'Seating stays low and generous. Wool, timber and leather carry the colour, leaving the walls quiet.',
    features: ['High ribbon window', 'Natural material palette', 'Layered lighting', 'Zoned seating'],
    image: 'living-warm', gallery: ['living-open', 'living-dark', 'living-sage'], isSample: true,
  },
  {
    slug: 'pale-oak-kitchen', title: 'Pale Oak Kitchen', category: 'Kitchens', service: 'kitchen-solutions',
    summary: 'White stone, pale oak and one long working island.',
    brief: 'A bright family kitchen with seating for four.',
    approach: 'A single island handles preparation, serving and homework. Oak softens the white surfaces and links to the floor.',
    features: ['Four-seat island', 'Oak tall units', 'Pendant lighting', 'Handleless fronts'],
    image: 'kitchen-oak', gallery: ['kitchen-island', 'kitchen-shaker', 'kitchen-marble'], isSample: true,
  },
  {
    slug: 'timber-entrance', title: 'Timber Entrance', category: 'Construction', service: 'construction',
    summary: 'Dark panels above, warm timber below and a lit doorway between.',
    brief: 'Give a plain front elevation a sense of arrival.',
    approach: 'The entrance is recessed and lined in timber, so the light falls inwards and the door becomes the focus.',
    features: ['Recessed entrance', 'Vertical timber cladding', 'Concealed lighting'],
    image: 'house-timber-dusk', gallery: ['facade-night', 'house-cedar', 'facade-detail'], isSample: true,
  },
  {
    slug: 'media-wall', title: 'Floating Media Wall', category: 'Interiors', service: 'storage-solutions',
    summary: 'Open boxes and shelves arranged around a framed screen.',
    brief: 'Hide the cables and keep the floor clear.',
    approach: 'Wall-hung units free the floor and make the room feel wider. Closed boxes take the clutter, open ones take the plants.',
    features: ['Wall-hung joinery', 'Concealed cable routes', 'Mixed open and closed storage'],
    image: 'media-wall', gallery: ['bookcase', 'shelving-room', 'desk-shelf'], isSample: true,
  },
  {
    slug: 'stone-bathroom', title: 'Stone Bathroom', category: 'Other Projects', service: 'interior-design',
    summary: 'Marble, oak and a tall window over the garden.',
    brief: 'Make an everyday bathroom feel like a retreat.',
    approach: 'One floating oak vanity runs the length of the wall. Full-height glazing brings the garden into the room.',
    features: ['Floating oak vanity', 'Full-height glazing', 'Marble wall finish'],
    image: 'bath-marble', gallery: ['bath-dark', 'bedroom-doors', 'hallway'], isSample: true,
  },
  {
    slug: 'corner-window', title: 'Corner Window Seat', category: 'Glazing', service: 'glazing-solutions',
    summary: 'A frameless corner turned into the best seat in the house.',
    brief: 'Open up a blank corner that faced the trees.',
    approach: 'Glass meets glass at the corner, so the view carries through without a post. A low bench makes the most of it.',
    features: ['Glass-to-glass corner', 'Built-in seating', 'Timber ceiling'],
    image: 'corner-glazing', gallery: ['living-glazed', 'glazed-wall', 'gable-interior'], isSample: true,
  },
  {
    slug: 'sliding-wardrobe', title: 'Sliding Wardrobe Wall', category: 'Wardrobes', service: 'bespoke-wardrobes',
    summary: 'Taupe sliding doors with a dressing table built in.',
    brief: 'Storage, mirror and dressing table along one wall.',
    approach: 'Sliding panels keep the walkway clear. Glazed and open sections break up the length.',
    features: ['Sliding doors', 'Built-in dressing table', 'Glazed display section'],
    image: 'wardrobe-light', gallery: ['wardrobe-dark', 'bedroom-dark', 'niche-storage'], isSample: true,
  },
  {
    slug: 'window-shutters', title: 'Shuttered Bay', category: 'Other Projects', service: 'modern-shutters',
    summary: 'White shutters across four windows for soft, even light.',
    brief: 'Privacy from the street without losing daylight.',
    approach: 'Panels are split so the lower half can stay closed while light comes in above.',
    features: ['Individually measured panels', 'Adjustable slats', 'Painted finish'],
    image: 'shutters-room', gallery: ['shutters-window', 'living-double', 'hallway'], isSample: true,
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.slice(0, 5);
