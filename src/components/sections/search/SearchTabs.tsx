import { SEARCH_TABS } from "@/data/search";

interface SearchTabsProps {
  activeTab: number;
  onTabChange: (id: number) => void;
}

/** Tab selector ("Public Tours" / "Private Tours") at the top of the search card. */
const SearchTabs = ({ activeTab, onTabChange }: SearchTabsProps) => {
  return (
    <div className="flex w-full">
      {SEARCH_TABS.map((tab, index) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex-1 sm:flex-none
              flex items-center justify-center gap-2
              px-5 sm:px-6 py-3
              text-sm sm:text-lg
              font-semibold
              transition-colors
              ${
                isActive
                  ? "text-[#FA8B02] bg-white"
                  : "text-white bg-white/40"
              }
              ${index === 0 ? "rounded-tl-xl" : ""}
              ${
                index === SEARCH_TABS.length - 1
                  ? "rounded-tr-xl"
                  : ""
              }
            `}
          >
            <Icon size={18} />
            {tab.title}
          </button>
        );
      })}
    </div>
  );
};

export default SearchTabs;
