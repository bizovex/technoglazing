import type { GalleryItem, ProcessStep, Testimonial } from '@/types';

export const processSteps: ProcessStep[] = [
  { title: 'Initial Enquiry', short: 'Tell us about the space and what you would like to change.', detail: 'Send a few lines about the project, your postcode and any photographs you have. There is no need for drawings or exact measurements at this stage.', youGet: 'A reply to talk through your ideas and arrange a consultation.', image: 'signing' },
  { title: 'Consultation', short: 'We listen, look at the space and discuss what is possible.', detail: 'We talk about how you use the space, what is not working and what matters most to you. This is also the time to discuss budget, timing and any constraints.', youGet: 'A shared understanding of the brief and the priorities.', image: 'hallway' },
  { title: 'Planning & Design', short: 'Layouts, materials and details take shape.', detail: 'Measurements are turned into a layout. Materials, finishes and details are narrowed down until the direction is clear and practical to build.', youGet: 'A defined scheme with agreed materials and finishes.', image: 'plans' },
  { title: 'Quotation', short: 'A clear written quotation for the agreed scope.', detail: 'The quotation sets out what is included, so you can see where the money goes and adjust the scope before committing.', youGet: 'A written quotation to review in your own time.', image: 'desk-shelf' },
  { title: 'Project Execution', short: 'Making, building and fitting, with regular updates.', detail: 'Work follows an agreed sequence. You are kept informed of progress, and any decisions that come up are discussed before they are made.', youGet: 'Regular updates and a point of contact throughout.', image: 'joiner' },
  { title: 'Final Handover', short: 'We walk through the finished work together.', detail: 'We go through the completed work with you, check the details and explain how to look after the materials that have been used.', youGet: 'A finished space, checked with you in person.', image: 'gable-interior' },
];

/** Placeholder layout copy only. Replace with genuine customer reviews and set isPlaceholder: false. */
export const testimonials: Testimonial[] = [
  { quote: 'Placeholder review. A short customer comment about the finished kitchen and how the project was handled will appear here.', name: 'Customer name', context: 'Kitchen project, location', isPlaceholder: true },
  { quote: 'Placeholder review. A comment about communication, tidiness and attention to detail would sit well in this position.', name: 'Customer name', context: 'Wardrobe project, location', isPlaceholder: true },
  { quote: 'Placeholder review. Two or three sentences in the customer’s own words work best at this size.', name: 'Customer name', context: 'Glazing project, location', isPlaceholder: true },
];

export const gallery: GalleryItem[] = [
  { type: 'image', image: 'living-glazed', caption: 'Open-plan living with full-width glazing' },
  { type: 'video', src: '/media/walkthrough.mp4', poster: 'gable-interior', caption: 'House walkthrough, illustrative visualisation' },
  { type: 'image', image: 'wardrobe-dark', caption: 'Lit open wardrobe in dark timber' },
  { type: 'image', image: 'terrace-night', caption: 'Living space opening to a terrace' },
  { type: 'image', image: 'kitchen-walnut', caption: 'Walnut and black kitchen' },
  { type: 'image', image: 'bath-dark', caption: 'Monochrome bathroom' },
  { type: 'image', image: 'house-garden', caption: 'Dark cladding and timber among the trees' },
  { type: 'image', image: 'lounge-green', caption: 'Deep green reading corner' },
];
