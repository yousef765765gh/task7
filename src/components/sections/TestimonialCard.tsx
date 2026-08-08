import Image from "next/image";
import { BiSolidQuoteAltRight } from "react-icons/bi";
import { TestimonialCardProps } from "@/types";

/** Single customer testimonial card with a quote and avatar. */
const TestimonialCard = ({ name, image, review }: TestimonialCardProps) => {
  return (
    <div className="relative border border-[#EFEFEF] rounded-3xl p-6 sm:p-7.5 flex flex-col items-center text-center bg-white transition duration-300 hover:-translate-y-2 hover:shadow-lg">
      <Image
        src={image}
        alt={name}
        width={80}
        height={80}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
      />

      <h3 className="mt-3 sm:mt-4 sm:text-lg text-[#333333]">{name}</h3>

      <div className="relative mt-4 sm:mt-9.5 mb-8">
        <BiSolidQuoteAltRight className="absolute left-0 -top-6 sm:-top-10 text-[#fa8a0227] text-3xl sm:text-4xl" />

        <p className="md:text-lg text-[#333333] leading-6 sm:leading-7.5 px-2 sm:px-0">
          {review}
        </p>

        <BiSolidQuoteAltRight className="absolute right-0 -bottom-6 sm:-bottom-8 text-[#fa8a0227] text-3xl sm:text-4xl" />
      </div>
    </div>
  );
};

export default TestimonialCard;
