import { TitleProps } from "@/types";

/** Large hero title with supporting description text. */
const Title = ({ title, description }: TitleProps) => {
  return (
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-podcast">
        {title}
      </h1>

      <p className="mt-4 font-open-sans text-sm sm:text-base md:text-xl lg:text-2xl font-bold px-4 sm:px-10 md:px-24 lg:px-80">
        {description}
      </p>
    </div>
  );
};

export default Title;
