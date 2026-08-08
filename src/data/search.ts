import { Globe, Users } from "lucide-react";
import type { SearchFieldData, SearchTabData } from "@/types";

/** Tabs in the home hero's search card. */
export const SEARCH_TABS: SearchTabData[] = [
  { id: 1, title: "Public Tours", icon: Globe },
  { id: 2, title: "Private Tours", icon: Users },
];

/** Fields in the home hero's search card. */
export const SEARCH_FIELDS: SearchFieldData[] = [
  {
    id: 1,
    label: "Number of people",
    placeholder: "Choose number",
    image: "/assets/images/icon_privatetours.png",
  },
  {
    id: 2,
    label: "Date",
    placeholder: "Choose Date",
    image: "/assets/images/icon_calender.png",
  },
  {
    id: 3,
    label: "Time",
    placeholder: "Choose Time",
    image: "/assets/images/icon_clock.png",
  },
  {
    id: 4,
    label: "Tour",
    placeholder: "Select Tour",
    image: "/assets/images/icon_tour.png",
  },
  {
    id: 5,
    label: "Transportation",
    placeholder: "Select Transportation",
    image: "/assets/images/icon_car.png",
  },
];
