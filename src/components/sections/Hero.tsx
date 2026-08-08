import Image from "next/image";
import { HeroProps } from "@/types";

/** Full-viewport hero banner with a background image and overlaid content. */
const Hero = ({ children, imageSrc = "/assets/images/hero.jpg", imageAlt = "Hero", contentClassName = "" }: HeroProps) => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/30" />

      <div
        className={`relative z-10 flex min-h-screen flex-col items-center lg:justify-center px-5 pt-28 sm:pt-32 lg:pt-24 text-white ${contentClassName}`}>
        {children}
      </div>
    </section>
  );
};

export default Hero;
