import { ReactNode } from "react";

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color?: string;
}

export default function CardRed({
  icon,
  title,
  description,
  color = "red",
}: InfoCardProps) {
  return (
    <div className="p-4 border-l-4 border-red-600 bg-red-50 rounded-r-lg">
      <div className="flex items-start gap-3">
        <div className={`text-${color}-600 flex-shrink-0 mt-1`}>{icon}</div>
        <div>
          <p className="font-semibold text-gray-900 mb-1">{title}</p>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
}
