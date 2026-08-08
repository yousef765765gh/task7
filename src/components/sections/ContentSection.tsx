import Image from "next/image";
import { ContentSectionProps } from "@/types";

/**
 * Two-column promo section: arbitrary content on the left (e.g. `InfoCard`,
 * `BookingForm`) and a decorative image on the right, over a shared
 * background. `heightClassName`/`imageClassName` are per-instance because
 * each background/decorative image pair has its own aspect ratio.
 */
const ContentSection = ({ imageSrc, imageAlt, children, heightClassName = "", imageClassName = "" }: ContentSectionProps) => {
  return (
    <section className="pt-10 md:pt-28">
      <div className={`relative flex items-center justify-center ${heightClassName}`}>
        {/* Background */}
        <Image
          src="/assets/images/bg.png"
          alt="Background"
          fill
          className="object-cover -z-10"
        />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-3 items-center">
          {/* Left Content */}
          <div>
            {children}
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={550}
              height={650}
              className={`hidden lg:block absolute ${imageClassName}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
