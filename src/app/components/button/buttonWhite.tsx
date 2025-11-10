import { ReactNode, MouseEventHandler } from "react";

interface ButtonProps {
  icon?: ReactNode;
  text: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const ButtonWhite: React.FC<ButtonProps> = ({ icon, text, onClick }) => {
  return (
    <button
      className="flex items-center border rounded-lg p-2 hover:bg-gray-100"
      onClick={onClick}
    >
      {icon}
      {text}
    </button>
  );
};

export default ButtonWhite;
