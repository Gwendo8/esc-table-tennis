// components/MemberCard.tsx
import React from "react";

interface MemberCardProps {
  name: string;
  role: string;
  image: string;
}

const MemberCard: React.FC<MemberCardProps> = ({ name, role, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-red-100 transition-all duration-300">
      <div className="relative overflow-hidden">
        <img
          src={image || "/placeholder.svg?height=300&width=300"}
          alt={name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
      <div className="p-6 text-center">
        <h3 className="font-bold text-xl text-gray-900 mb-2">{name}</h3>
        <p className="text-red-600 font-semibold text-lg">{role}</p>
      </div>
    </div>
  );
};

export default MemberCard;
