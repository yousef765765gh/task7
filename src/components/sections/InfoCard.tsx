import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";

interface InfoCardProps {
  title: string;
  description: string;
  buttonText: string;
}

/** Small promo card (title, description, CTA button) used inside `ContentSection`. */
const InfoCard = ({ title, description, buttonText }: InfoCardProps) => {
  return (
    <div className="flex flex-col justify-center items-center gap-8 bg-white/30 rounded-3xl p-7.5">

      <Heading title={title} className="text-center" />

      <p className="text-black text-lg leading-6 text-center">
        {description}
      </p>

      <Button buttonText={buttonText} className="text-white" />
    </div>
  );
};

export default InfoCard;
