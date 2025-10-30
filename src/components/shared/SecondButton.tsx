import { Button } from "../ui/button";

interface Props {
  label: String;
  onClick: () => void;
}

const SecondButton = ({ label, onClick }: Props) => {
  return (
    <Button
      type="button"
      onClick={onClick}
      variant="outline"
      size="sm"
      className="bg-transparent border-emerald-600 text-emerald-400 hover:bg-emerald-600/10 hover:text-emerald-400"
    >
      {label}
    </Button>
  );
};

export default SecondButton;
