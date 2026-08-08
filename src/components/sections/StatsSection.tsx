import { StatsSectionProps } from "@/types";
import StatCard from "./StatCard";
import Image from "next/image";

/** Highlight-card grid over a background image, used on the about page. */
const StatsSection = ({ backgroundImage, stats, className = "" }: StatsSectionProps) => {
  return (
    <section className="pt-10 md:pt-28">
      <div className={`relative overflow-hidden py-10 lg:py-20 ${className}`}>
        {/* Background Image */}
        <Image
          src={backgroundImage}
          alt="Background"
          fill
          priority
          className="object-cover h-fit "
        />

        {/* Cards */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {stats.map((stat) => (
              <StatCard
                key={stat.id}
                image={stat.image}
                title={stat.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
