import { ServicesSectionProps } from "@/types";
import ServiceCard from "./ServiceCard";

/** Grid of `ServiceCard`s for the home page's "Services" section. */
const ServicesSection = ({ services, className = "" }: ServicesSectionProps) => {
  return (
    <section className={`px-4 sm:px-6 md:px-5 pt-8 sm:pt-16 md:pt-20 lg:pt-28 ${className}`}>
      <div className="max-w-300 mx-auto grid gap-6 sm:gap-7 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            image={service.image}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
