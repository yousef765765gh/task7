import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Heading from "@/components/ui/Heading";
import { BOOKING_FORM_FIELDS } from "@/data/bookingForm";

interface BookingFormProps {
  title: string;
  buttonText: string;
}

/** "Book Now" form used inside `ContentSection`. */
const BookingForm = ({ title, buttonText }: BookingFormProps) => {
  return (
    <div>
      <Heading title={title} className="text-center mb-8" />
      <form className="rounded-4xl bg-white/30 p-3 lg:p-7.5">
        <div className="grid gap-3 sm:gap-6 grid-cols-1 sm:grid-cols-2">
          {BOOKING_FORM_FIELDS.map((field) => (
            <FormField
              key={field.id}
              label={field.label}
              placeholder={field.placeholder}
              type={field.type}
              icon={field.icon}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button buttonText={buttonText} className="text-white" />
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
