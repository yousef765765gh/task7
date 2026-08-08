import Image from "next/image";
import { ServiceCardProps } from "@/types";

/** Card describing a single service, used in the "Services" grid. */
const ServiceCard = ({ image, title, description, className = "" }: ServiceCardProps) => {
  return (
    <article className={`flex flex-col transition duration-300 hover:scale-97 ${className}`}>
      <Image
        src={image}
        alt={title}
        width={330}
        height={302}
        className="w-full h-48 sm:h-56 md:h-64 lg:h-75.5 rounded-3xl object-cover"
      />

      <h3 className="mt-3 sm:mt-4 lg:mt-5 text-lg sm:text-xl lg:text-[24px] font-bold text-[#333333]">
        {title}
      </h3>

      <p className="flex items-center flex-1 mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 text-[#333333]">
        {description}
      </p>
    </article>
  );
};

export default ServiceCard;
