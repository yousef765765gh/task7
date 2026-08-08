"use client";

import { useState } from "react";
import SearchTabs from "./search/SearchTabs";
import SearchField from "./search/SearchField";
import SearchButton from "./search/SearchButton";
import { SEARCH_FIELDS } from "@/data/search";

/** Tabbed search/booking card shown over the home page hero. */
const SearchCard = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="bg-white/20 p-5 rounded-xl w-full max-w-5xl mb-4 lg:mb-0">
      <div className="w-full shadow-2xl overflow-hidden rounded-xl">

        {/* Tabs */}
        <SearchTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Fields Row */}
        <div className="flex flex-col lg:flex-row items-stretch bg-white rounded-b-xl md:rounded-tr-xl">
          {SEARCH_FIELDS.map((field, index) => (
            <SearchField
              key={field.id}
              label={field.label}
              placeholder={field.placeholder}
              image={field.image}
              hasBorder={index < SEARCH_FIELDS.length - 1}
              roundedLeft={index === 0}
              roundedRight={false}
            />
          ))}

          {/* Search Button */}
          <SearchButton />
        </div>

      </div>
    </div>
  );
};

export default SearchCard;
