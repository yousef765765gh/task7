import { PricingSectionProps } from "@/types";
import PricingCard from "./PricingCard";

/** Grid of `PricingCard`s for the home page's "Pricing" section. */
const PricingSection = ({ packages }: PricingSectionProps) => {
  return (
    <div className="px-4 sm:px-6 md:px-5 pt-8 sm:pt-16 md:pt-20 lg:pt-28">
      <section className="max-w-7xl mx-auto grid gap-4 sm:gap-5 lg:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {packages.map((item) => (
          <PricingCard
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            features={item.features}
          />
        ))}
      </section>
    </div>
  );
};

export default PricingSection;
