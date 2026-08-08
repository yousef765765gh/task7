interface ButtonProps {
  buttonText: string;
  className?: string;
}

/** Primary call-to-action button used across sections and forms. */
const Button = ({ buttonText, className }: ButtonProps) => {
  return (
    <button
      className={`cursor-pointer rounded-[50px] bg-[#FA8B02] px-6 sm:px-7 py-2.5 text-base sm:text-lg lg:text-[20px] font-semibold transition hover:bg-[#e87f02] ${className}`}
    >
      {buttonText}
    </button>
  );
};

export default Button;
