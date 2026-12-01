// Add real, approved client testimonials here. The section stays hidden while this list is empty.
export type Testimonial = {
  name: string;
  role: string; // e.g. "Full-stack developer"
  quote: string; // the client's own words, with their permission
  source?: string; // e.g. "Upwork review", "LinkedIn recommendation"
  link?: string; // optional proof link
};

export const testimonials: Testimonial[] = [
  {
    name: "Vimal Desai",
    role: "Full-stack developer",
    source: "Professional feedback",
    quote:
      "Krishna has demonstrated strong business development skills, excellent client communication, and a proactive approach to identifying opportunities. His ability to understand client requirements, manage conversations, and maintain consistent follow-ups makes him a valuable professional to work with. His dedication and willingness to take ownership of responsibilities are impressive.",
  },
  {
    name: "Dhairya Shah",
    role: "Professional colleague",
    source: "Professional feedback",
    quote:
      "Working with Krishna has been a positive experience. He has a strong understanding of client acquisition, proposal management, and professional communication. What stands out is his ability to understand client expectations, approach opportunities strategically, and maintain meaningful professional relationships. His confidence, consistency, and commitment make him a reliable team member.",
  },
];
