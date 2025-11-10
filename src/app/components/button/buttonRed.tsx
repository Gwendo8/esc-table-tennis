import { ReactNode, MouseEventHandler } from "react";

interface ButtonProps {
  icon?: ReactNode;
  text: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const ButtonRed: React.FC<ButtonProps> = ({ icon, text, onClick }) => {
  return (
    <button
      className="flex items-center border rounded-lg p-2 bg-red-600 hover:bg-red-700 text-white"
      onClick={onClick}
    >
      {icon}
      {text}
    </button>
  );
};

export default ButtonRed;
