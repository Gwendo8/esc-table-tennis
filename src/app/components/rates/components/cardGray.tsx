import React from "react";

interface PriceCardProps {
  title: string;
  subtitle: string;
  price: string;
  colorClass?: string;
}

export default function CardGray({
  title,
  subtitle,
  price,
  colorClass = "text-red-600",
}: PriceCardProps) {
  return (
    <div className="bg-gray-100 p-4 rounded-lg border border-gray-200 flex justify-between items-center mt-3">
      <div>
        <h3 className="text-md font-semibold">{title}</h3>
        <p className="text-gray-600 text-sm">{subtitle}</p>
      </div>
      <p className={`text-2xl font-bold ${colorClass}`}>{price}</p>
    </div>
  );
}
