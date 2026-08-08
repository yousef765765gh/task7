import AboutSection from "@/components/sections/AboutSection";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Title from "@/components/ui/Title";
import StatsSection from "@/components/sections/StatsSection";
import { ParamsProps } from "@/types";
import { COMPANY_STATS } from "@/data/stats";
import { ABOUT_HIGHLIGHTS } from "@/data/about";

/** About page: hero, company story/stats, highlight cards, and testimonials. */
const About = async ({ searchParams }: ParamsProps) => {
  return (
    <div>
      <Header />
      <Hero
        imageSrc="/assets/images/about.jpg"
        imageAlt="About Us"
        contentClassName="text-center flex flex-col items-center justify-center text-white"
      >
        <Title
          title="Our team cares about your full relax"
          description="But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness."
        />
        <button className="border-white border-[1.5px] text-white px-5 py-2 mt-5 rounded-[50px] cursor-pointer">
          View our Tour Packages
        </button>
      </Hero>
      <AboutSection
        badge="WELCOME TO OUR SITE!"
        title="We Are The Center Of Lucca To Offer You The Best"
        description="We are right in the center of Lucca to offer you the real city life! With years of experience in practically every tourism sector, with us you can find complete packages at the lowest price, to travel and learn and have fun all without worries and without stress. What are you waiting for, book a bright evening, a trip to beautiful Tuscany or a personal tour for you!"
        imageSrc="/assets/images/aboutimg.png"
        imageAlt="About us"
        stats={COMPANY_STATS}
      />
      <StatsSection
        backgroundImage="/assets/images/bg.png"
        stats={ABOUT_HIGHLIGHTS}
      />
      <TestimonialsSection searchParams={searchParams} />
    </div>
  );
};

export default About;
