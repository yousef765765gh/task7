import Image from "next/image";
import { StatCardProps } from "@/types";

/** Icon + title highlight card, used in `StatsSection`. */
const StatCard = ({ image, title, className = "" }: StatCardProps) => {
  return (
    <div
      className={`bg-white/30 rounded-3xl p-7.5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg ${className}`}
    >
      <Image
        src={image}
        alt={title}
        width={60}
        height={60}
        className="mb-4"
      />

      <h3 className="font-semibold text-[20px] text-black flex-1 flex items-center">
        {title}
      </h3>
    </div>
  );
};

export default StatCard;
