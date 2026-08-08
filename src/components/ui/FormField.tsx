import { IconType } from "react-icons";

interface FormFieldProps {
  label: string;
  placeholder: string;
  type?: string;
  icon?: IconType;
}

/** Labelled text input, optionally with a trailing icon, used inside forms. */
const FormField = ({ label, placeholder, type = "text", icon: Icon }: FormFieldProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-semibold text-sm sm:text-lg text-[#333] w-full block">
        {label}
      </label>

      <div className="relative w-full">
        <input
          type={type}
          placeholder={placeholder}
          className={`w-full rounded-lg bg-white placeholder:text-xs placeholder:sm:text-sm placeholder:md:text-[16px] pl-1.5 sm:pl-3 sm:py-2 md:pl-6 md:py-4 outline-none ${Icon ? "pr-12" : "pr-6"}`}
        />

        {Icon && (
          <Icon
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#33333374]"
            size={18}
          />
        )}
      </div>
    </div>
  );
};

export default FormField;
