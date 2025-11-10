"use client";

import React from "react";

import { Calendar, Users } from "lucide-react";
import ButtonRed from "../button/buttonRed";
import ButtonWhite from "../button/buttonWhite";

const ClubIntro: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-500/10 hover:bg-red-100">
            Depuis 1985
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Club de Tennis de Table de{" "}
            <span className="text-red-600">Faulquemont</span>
          </h1>
          <p className="text-lg text-gray-600">
            Entraînements, compétition, convivialité et passion du ping pour
            tous les niveaux.
          </p>

          <div className="flex gap-3 justify-center lg:justify-start">
            <ButtonRed text="S'inscrire" icon={<Users className="h-5 w-5" />} />
            <ButtonWhite
              text="Calendrier"
              icon={<Calendar className="h-5 w-5" />}
            />
          </div>
        </div>

        <div className="relative">
          <img
            src="/img/img-accueil.jpg"
            alt="Photos des 3 premières équipes"
            className="w-full h-auto rounded-2xl shadow-2xl object-cover transform hover:scale-105 transition-transform duration-300 ease-in-out"
          />
        </div>
      </div>
    </div>
  );
};

export default ClubIntro;
