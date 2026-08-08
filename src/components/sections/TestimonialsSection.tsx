import { ParamsProps } from "@/types";
import Heading from "@/components/ui/Heading";
import PaginationControls from "@/components/ui/PaginationControls";
import TestimonialCard from "./TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";
import { paginate } from "@/lib/pagination";

const ITEMS_PER_PAGE = 2;

/** "Happy Customers Says" section with a paginated grid of testimonials. */
const TestimonialsSection = async ({ searchParams }: ParamsProps) => {
  const params = await searchParams;

  const currentPage = Number(params.testimonials) || 1;
  const { totalPage, pageItems: currentTestimonials } = paginate(
    TESTIMONIALS,
    currentPage,
    ITEMS_PER_PAGE
  );

  return (
    <section className="px-4 sm:px-6 md:px-5 py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-10 sm:mb-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Heading title="Happy Customers Says" />

          <PaginationControls
            currentPage={currentPage}
            totalPage={totalPage}
            pageKey="testimonials"
          />
        </div>

        <div className="grid gap-6 sm:gap-8 grid-cols-1 lg:grid-cols-2">
          {currentTestimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              image={testimonial.image}
              review={testimonial.review}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
