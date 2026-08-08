import type { Service, Package } from "@/types";

/** Services shown in the home page's "Services" section. */
export const SERVICES: Service[] = [
  {
    id: 1,
    image: "/assets/images/bike2.png",
    title: "Bike and rickshaw rental",
    description: "Book your quality vehicle quickly for an hour or all day!",
  },
  {
    id: 2,
    image: "/assets/images/guide.jpg",
    title: "Guided tour of the countryside",
    description:
      "Live the real Lucchese experience by visiting the suburbs by bike!",
  },
  {
    id: 3,
    image: "/assets/images/taxi.jpg",
    title: "Taxi and NCC service",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
  },
  {
    id: 4,
    image: "/assets/images/bus.png",
    title: "Bus Package",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
  },
];

/** Rental/tour packages shown in the home page's "Pricing" section. */
export const PACKAGES: Package[] = [
  {
    id: 1,
    image: "/assets/images/bike3.png",
    title: "Bike / Rickshaw",
    price: 10,
    features: [
      { id: 1, image: "/assets/images/icon_oneday.png", text: "Your bike for a day" },
      { id: 2, image: "/assets/images/icon_map.png", text: "City App" },
      { id: 3, image: "/assets/images/icon_citymap.png", text: "Discount on Rickshaw" },
      { id: 4, image: "/assets/images/icon_support.png", text: "Guaranteed Support" },
    ],
  },
  {
    id: 2,
    image: "/assets/images/bikeTours.png",
    title: "Bike Tours",
    price: 30,
    features: [
      { id: 1, image: "/assets/images/icon_mountainbike.png", text: "A Mountain Bike Included" },
      { id: 2, image: "/assets/images/icon_guide.png", text: "A Guide For You" },
      { id: 3, image: "/assets/images/icon_water.png", text: "Bottle of water" },
      { id: 4, image: "/assets/images/icon_support.png", text: "Guaranteed Support" },
    ],
  },
  {
    id: 3,
    image: "/assets/images/busTrips.png",
    title: "Bus Trips",
    price: 45,
    features: [
      { id: 1, image: "/assets/images/icon_ticket.png", text: "Park ticket" },
      { id: 2, image: "/assets/images/icon_bus.png", text: "Return bus" },
      { id: 3, image: "/assets/images/icon_companion.png", text: "Companion" },
      { id: 4, image: "/assets/images/icon_support.png", text: "Guaranteed Support" },
    ],
  },
  {
    id: 4,
    image: "/assets/images/taxi.jpg",
    title: "Transfer",
    price: 10,
    features: [
      { id: 1, image: "/assets/images/icon_driver.png", text: "Personal Driver" },
      { id: 2, image: "/assets/images/icon_location.png", text: "Wherever You Want" },
      { id: 3, image: "/assets/images/icon_bestprice.png", text: "At the best price" },
      { id: 4, image: "/assets/images/icon_support.png", text: "Guaranteed Support" },
    ],
  },
];
