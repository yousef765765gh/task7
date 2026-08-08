import Heading from "@/components/ui/Heading";
import PaginationControls from "@/components/ui/PaginationControls";
import DestinationCard from "./DestinationCard";
import { ParamsProps } from "@/types";
import { DESTINATIONS } from "@/data/destinations";
import { paginate } from "@/lib/pagination";

const ITEMS_PER_PAGE = 4;

/** "Popular Destinations" section with a paginated grid of `DestinationCard`s. */
const PopularDestinations = async ({ searchParams }: ParamsProps) => {
  const params = await searchParams;

  const currentPage = Number(params.destinations) || 1;
  const { totalPage, pageItems: currentDestinations } = paginate(
    DESTINATIONS,
    currentPage,
    ITEMS_PER_PAGE
  );

  return (
    <section className="px-4 sm:px-6 md:px-5 py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl">

        <div className="mb-14 flex items-center justify-between">
          <Heading title="Explore Our Popular Destinations" />

          <PaginationControls
            currentPage={currentPage}
            totalPage={totalPage}
            pageKey="destinations"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {currentDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              image={destination.image}
              title={destination.title}
              price={destination.price}
              day={destination.day}
              people={destination.people}
              description={destination.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
