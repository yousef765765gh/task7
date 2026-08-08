import Image from "next/image";

interface SearchFieldProps {
  label: string;
  placeholder: string;
  image: string;
  imageAlt?: string;
  hasBorder?: boolean;
  roundedLeft?: boolean;
  roundedRight?: boolean;
}

/** One field (e.g. "Date", "Time") in the search card's field row. */
const SearchField = ({ label, placeholder, image, imageAlt, hasBorder = true, roundedLeft = false, roundedRight = false }: SearchFieldProps) => {
  return (
    <div
      className={`
        flex-1 flex flex-col justify-center
        px-4 sm:px-5 py-4 cursor-pointer
        ${
          hasBorder
            ? "border-b md:border-b-0 md:border-r border-gray-200"
            : ""
        }
        ${roundedLeft ? "md:rounded-bl-xl" : ""}
        ${roundedRight ? "md:rounded-br-xl" : ""}
      `}
    >
      <div className="flex items-center gap-2 text-[#333333] font-semibold text-sm sm:text-base">
        <Image
          src={image}
          alt={imageAlt ?? label}
          width={24}
          height={24}
          className="object-contain"
        />
        <span>{label}</span>
      </div>

      <div className="flex items-center justify-between text-[#333333] text-sm pl-6 mt-1">
        <span>{placeholder}</span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </div>
  );
};

export default SearchField;
