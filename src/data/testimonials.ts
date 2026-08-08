import type { Testimonial } from "@/types";

const PLACEHOLDER_REVIEW =
  "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure";

/** Customer testimonials shown in the "Happy Customers Says" section. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Lyod Gomez",
    image: "/assets/images/customer.png",
    review: PLACEHOLDER_REVIEW,
  },
  {
    id: 2,
    name: "Lyod Gomez",
    image: "/assets/images/customer.png",
    review: PLACEHOLDER_REVIEW,
  },
  {
    id: 3,
    name: "Sarah Wilson",
    image: "/assets/images/girl.png",
    review: PLACEHOLDER_REVIEW,
  },
  {
    id: 4,
    name: "Emma Brown",
    image: "/assets/images/girl2.png",
    review: PLACEHOLDER_REVIEW,
  },
];
