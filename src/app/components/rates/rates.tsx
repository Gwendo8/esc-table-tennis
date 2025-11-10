import { CheckCircle2, FileText } from "lucide-react";
import CardRed from "../club/components/cardRed";
import CardGray from "./components/cardGray";

export default function Rates() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">
          Tarifs et Modalités d’Inscription
        </h1>
        <p className="text-lg text-gray-600">Des formules adaptées à tous</p>

        <div className="bg-white border border-gray-100 shadow-md rounded-2xl max-w-5xl p-8 mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-10 text-left">
            {/*Colonne gauche : tarifs */}
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-4">Tarifs Annuels</h2>
              {/**/}
              <CardGray
                title="Jeunes (1re licence)"
                subtitle="Raquette offerte"
                price="100€"
              />
              {/**/}
              <CardGray
                title="Non compétiteurs"
                subtitle="Jeunes ou Seniors"
                price="110€"
              />
              {/**/}
              <CardGray
                title="Jeunes compétiteurs"
                subtitle="150€ si critérium fédéral"
                price="120€"
              />
              {/**/}
              <CardGray
                title="Compétiteurs séniors"
                subtitle="180€ si critérium fédéral"
                price="150€"
              />
              <div className="bg-red-50 p-4 rounded-lg border border-red-100 mt-4 flex justify-between items-center">
                <div>
                  <h3 className="text-md font-semibold">Familles</h3>
                  <p className="text-gray-600 text-sm">
                    Réduction de 10€ sur la seconde licence
                  </p>
                </div>
                <p className="text-2xl font-bold text-red-600">-10€</p>
              </div>
              {/**/}
              <div className="bg-red-50 p-4 rounded-lg border border-red-100 mt-4 flex justify-between items-center">
                <div>
                  <h3 className="text-md font-semibold">Familles</h3>
                  <p className="text-gray-600 text-sm">
                    Réduction de 15€ à partir de la 3ème licence
                  </p>
                </div>
                <p className="text-2xl font-bold text-red-600">-15€</p>
              </div>
            </div>
            {/*Colonne droite : documents requis*/}
            <div className="flex-1">
              <div className="space-y-4">
                <h2 className="text-xl font-bold mb-4">Documents Requis</h2>
                <CardRed
                  icon={<FileText className="w-5 h-5" />}
                  title="Certificat Médical"
                  description='Obligatoire pour tous les licenciés. Doit dater de moins de 3 mois et mentionner "absence de contre-indication à la pratique du tennis de table en compétition".'
                />
                <CardRed
                  icon={<CheckCircle2 className="w-5 h-5" />}
                  title="Pièce d'identité"
                  description="Copie d'une pièce d'identité en cours de validité (carte d'identité, passeport ou titre de séjour)"
                />
                <CardRed
                  icon={<CheckCircle2 className="w-5 h-5" />}
                  title="Photo d'identité"
                  description="Une photo d'identité récente pour la FFTT"
                />
                <CardRed
                  icon={<CheckCircle2 className="w-5 h-5" />}
                  title="Formulaire d'inscription"
                  description="A remplir sur place"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
