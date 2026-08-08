import Link from "next/link";
import type { FooterColumnType } from "@/types";

/** One column of links (or contact info) in the site footer. */
const FooterColumn = ({ heading, items, withIcons = false }: FooterColumnType) => (
  <div>
    <h4 className="text-white font-extrabold mb-4 text-[20px]">{heading}</h4>
    <ul className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const Icon = item.icon;
        const content = (
          <span className={`flex items-start gap-0.5 text-lg font-semibold text-white ${item.url ? "hover:text-[#FA8B02] transition-colors duration-200" : ""}`}>
            {withIcons && Icon && <Icon size={24} className="mt-0.5 text-[#FA8B02]" />}
            <span>{item.label}</span>
          </span>
        );

        return (
          <li key={i}>
            {item.url ? <Link href={item.url}>{content}</Link> : content}
          </li>
        );
      })}
    </ul>
  </div>
);

export default FooterColumn;
