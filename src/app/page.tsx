import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import SearchCard from "@/components/sections/SearchCard";
import Title from "@/components/ui/Title";
import AboutSection from "@/components/sections/AboutSection";
import ContentSection from "@/components/sections/ContentSection";
import InfoCard from "@/components/sections/InfoCard";
import BookingForm from "@/components/sections/BookingForm";
import ServicesSection from "@/components/sections/ServicesSection";
import PricingSection from "@/components/sections/PricingSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PopularDestinations from "@/components/sections/PopularDestinations";
import { ParamsProps } from "@/types";
import { COMPANY_STATS } from "@/data/stats";
import { SERVICES, PACKAGES } from "@/data/home";

/** Home page: hero/search, popular destinations, about, services, booking, pricing, testimonials. */
const Home = async ({ searchParams }: ParamsProps) => {
  return (
    <div>
      <Header />
      <Hero
        imageSrc="/assets/images/hero.jpg"
        imageAlt="Home Hero"
        contentClassName="flex flex-col items-center gap-5 text-center"
      >
        <Title
          title="Enjoy in the best way!"
          description="Enjoy our services for your trip anytime"
        />
        <SearchCard />
      </Hero>
      <PopularDestinations searchParams={searchParams} />
      <AboutSection
        badge="WELCOME TO OUR SITE!"
        title="We are the best company for your visit"
        description="After decades of experience, and a whole life in Lucca, we offer you the most complete tourism service in the city. In addition to having bikes and rickshaws to have as much fun as you want, you have the choice of tour guides with whom to tour and drivers for your every need! We offer packages in the way that you get the most at the lowest price. Book with us and we will always be available for you!"
        imageSrc="/assets/images/girl.png"
        imageAlt="About us"
        stats={COMPANY_STATS}
      />
      <ContentSection
        imageSrc="/assets/images/girl2.png"
        imageAlt="About"
        heightClassName="h-[450px]"
        imageClassName="-bottom-14 object-cover h-150"
      >
        <InfoCard
          title="We Make Every Trip Memorable"
          description="We offer unforgettable experiences with professional guides, carefully designed tours, and the best prices."
          buttonText="Learn More"
        />
      </ContentSection>
      <ServicesSection services={SERVICES} />
      <ContentSection
        imageSrc="/assets/images/bike.png"
        imageAlt="About"
        heightClassName="h-[650px] sm:h-[600px]"
        imageClassName="-bottom-21 object-contain h-[542px] scale-x-[-1]"
      >
        <BookingForm buttonText="Book Now" title="Book Now Bike" />
      </ContentSection>
      <PricingSection packages={PACKAGES} />
      <TestimonialsSection searchParams={searchParams} />
    </div>
  );
};

export default Home;
