// Add real, approved client testimonials here. The section stays hidden while this list is empty.
export type Testimonial = {
  name: string;
  role: string; // e.g. "Full-stack developer"
  quote: string; // the client's own words, with their permission
  source?: string; // e.g. "Upwork review", "LinkedIn recommendation"
  link?: string; // optional proof link
};

export const testimonials: Testimonial[] = [];
