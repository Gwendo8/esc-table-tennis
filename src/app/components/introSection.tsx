import React from "react";

interface IntroSectionProps {
  badgeText: string;
  badgeColor: string;
  title: React.ReactNode;
  subtitle: string;
}

export default function IntroSection({
  badgeText,
  badgeColor,
  title,
  subtitle,
}: IntroSectionProps) {
  return (
    <div className="container mx-auto px-4 pt-7">
      <div className="grid items-center">
        <div className="text-center space-y-6">
          <span
            className={`inline-flex items-center rounded-full bg-${badgeColor}-50 px-3 py-1 text-sm font-medium text-${badgeColor}-700 ring-1 ring-inset ring-${badgeColor}-500/10 hover:bg-${badgeColor}-100`}
          >
            {badgeText}
          </span>
          <h1 className="font-bold text-6xl">{title}</h1>
          <p className="text-lg text-gray-600">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
