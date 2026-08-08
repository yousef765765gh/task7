interface HeadingProps {
  title: string;
  className?: string;
}

/** Section heading (h2) used across sections for consistent typography. */
const Heading = ({ title, className = "" }: HeadingProps) => {
  return (
    <h2
      className={`text-[20px] sm:text-[28px] lg:text-[32px] font-extrabold text-[#333333] leading-tight ${className}`}
    >
      {title}
    </h2>
  );
};

export default Heading;
