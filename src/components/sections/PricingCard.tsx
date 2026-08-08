import Image from "next/image";
import Button from "@/components/ui/Button";
import { PricingCardProps } from "@/types";

/** Card showing a single pricing package with its included features. */
const PricingCard = ({ image, title, price, features }: PricingCardProps) => {
  return (
    <article className="overflow-hidden rounded-3xl bg-white border border-[#EFEFEF] transition duration-300 hover:scale-97">
      {/* Image */}
      <div className="relative">
        <Image
          src={image}
          alt={title}
          width={340}
          height={340}
          className="w-full h-48 sm:h-56 md:h-64 lg:h-85 object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 lg:p-6">
        <h3 className="text-lg sm:text-xl lg:text-[20px] font-extrabold uppercase text-[#333333]">
          {title}
        </h3>

        <div className="mt-3 sm:mt-4 flex items-end gap-1">
          <span className="text-lg sm:text-[20px] text-[#3333339a] self-start">€</span>

          <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FA8B02]">
            {price}
          </span>

          <span className="mb-1 text-sm sm:text-base text-[#3333339a]">
            /day
          </span>
        </div>

        <div className="mt-6 sm:mt-7 lg:mt-8 flex flex-col gap-3 sm:gap-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center gap-2 sm:gap-3"
            >
              <Image
                src={feature.image}
                alt={feature.text}
                width={18}
                height={18}
                className="w-4 h-4 sm:w-4.5 sm:h-4.5 object-contain shrink-0"
              />

              <span className="text-sm sm:text-[15px] text-[#555]">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        <Button
          buttonText="Book Now"
          className="mt-6 sm:mt-7 lg:mt-8 w-full bg-transparent border border-[#FA8B02] text-[#FA8B02] hover:text-white"
        />
      </div>
    </article>
  );
};

export default PricingCard;
