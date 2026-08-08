import { Search } from "lucide-react";

/** Submit button at the end of the search card's field row. */
const SearchButton = () => {
  return (
    <div className="flex items-center justify-center mx-3 my-3 lg:my-0">
      <button
        className="bg-[#FA8B02] text-white rounded-xl w-full lg:w-18 h-14 lg:h-18 px-6 lg:p-6 flex items-center justify-center gap-2"
        aria-label="Search"
      >
        <Search size={24} />

        <span className="lg:hidden font-semibold text-sm">
          Search
        </span>
      </button>
    </div>
  );
};

export default SearchButton;
