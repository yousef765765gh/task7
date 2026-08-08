import { FiCalendar, FiClock, FiChevronDown } from "react-icons/fi";
import type { BookingFormFieldData } from "@/types";

/** Fields in the "Book Now" form. */
export const BOOKING_FORM_FIELDS: BookingFormFieldData[] = [
  {
    id: 1,
    label: "Name and Surname",
    placeholder: "Enter your name and surname",
  },
  {
    id: 2,
    label: "Email Address",
    placeholder: "Enter your email address",
    type: "email",
  },
  {
    id: 3,
    label: "Telephone Number",
    placeholder: "Enter your telephone number",
    type: "tel",
  },
  {
    id: 4,
    label: "Service Type",
    placeholder: "Select the service type",
    icon: FiChevronDown,
  },
  {
    id: 5,
    label: "Date",
    placeholder: "Select the date",
    icon: FiCalendar,
  },
  {
    id: 6,
    label: "Time",
    placeholder: "Select the time",
    icon: FiClock,
  },
];
