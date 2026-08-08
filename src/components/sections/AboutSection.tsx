import Image from "next/image";
import { AboutSectionProps } from "@/types";
import Heading from "@/components/ui/Heading";

/** "About us" section: image, badge, title, description, and optional stat row. */
const AboutSection = ({ badge, title, description, imageSrc, imageAlt = "About", stats = [] }: AboutSectionProps) => {
  return (
    <section className="px-5 sm:px-8 lg:px-25 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        <div className="relative w-full max-w-[320px] sm:max-w-105 lg:max-w-130 aspect-square shrink-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain"
          />
        </div>

        <div className="flex-1 flex flex-col gap-5 text-center lg:text-left">

          {badge && (
            <p className="font-semibold text-[#33333363] uppercase tracking-wider">
              {badge}
            </p>
          )}

          <Heading title={title} />

          <p className="text-[#333333] text-base sm:text-lg leading-7 sm:leading-8">
            {description}
          </p>

          {stats.length > 0 && (
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-10 mt-2">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl lg:text-3xl font-bold text-[#FA8B02] leading-none">
                    {stat.value}
                  </span>

                  <span className="mt-2 text-[#33333363] leading-6">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
