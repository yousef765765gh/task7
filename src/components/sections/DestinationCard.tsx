import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { PiUsersThreeBold } from "react-icons/pi";
import { DestinationCardProps } from "@/types";

/** Card summarising a single destination/tour in the "Popular Destinations" grid. */
const DestinationCard = ({ image, title, price, day, people, description }: DestinationCardProps) => {
  return (
    <div className="flex h-full flex-col">
      <Image
        src={image}
        alt={title}
        width={330}
        height={404}
        className="h-101 w-full rounded-[30px] object-cover"
      />

      <div className="mt-5 flex flex-1 flex-col">
        {/* Title */}
        <h3 className="min-h-16 text-[24px] font-bold text-[#333333]">
          {title}
        </h3>

        {/* Price */}
        <p className="mt-2 font-semibold text-lg text-[#333333]">
          from{" "}
          <span className="text-[24px] font-extrabold text-[#FA8B02]">
            {price}
          </span>
        </p>

        {/* Info */}
        <div className="mt-4 flex items-center justify-between text-sm text-[#FA8B02]">
          <div className="flex items-center gap-2">
            <CalendarDays size={15} />
            <span>{day}</span>
          </div>

          <div className="flex items-center gap-2">
            <PiUsersThreeBold />
            <span>{people}</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 min-h-27.5 leading-7 text-[#555555]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default DestinationCard;
