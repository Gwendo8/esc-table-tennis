import { Mail } from "lucide-react";
import CardTimeTable from "./components/cardTimeTable";

export default function TimeTables() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">{"Horaires d'ouverture"}</h1>
        <p className="text-lg text-gray-600">Venez jouer quand vous voulez</p>
        <div className="bg-white border border-gray-100 shadow-md rounded-2xl max-w-6xl p-8 mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-10 text-left">
            {/* Colonne gauche : Planning Hebdomadaire */}
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Planning Hebdomadaire
              </h2>
              <div className="space-y-4">
                <div className="space-y-6">
                  <CardTimeTable
                    day="Mardi"
                    sessions={[
                      {
                        label: "Perfectionnement",
                        color: "bg-green-100 text-green-800",
                        time: "18h30 - 20h00",
                      },
                      {
                        label: "Libre",
                        color: "bg-blue-100 text-blue-800",
                        time: "20h00 - 22h00",
                      },
                    ]}
                  />
                  <CardTimeTable
                    day="Mercredi"
                    sessions={[
                      {
                        label: "Baby ping",
                        color: "bg-pink-100 text-pink-800",
                        time: "11h00 - 12h00",
                      },
                      {
                        label: "Débutants",
                        color: "bg-violet-100 text-violet-800",
                        time: "14h00 - 15h30",
                      },
                      {
                        label: "Jeunes confirmés",
                        color: "bg-red-100 text-red-800",
                        time: "15h30 - 17h00",
                      },
                      {
                        label: "Entraînement libre",
                        color: "bg-blue-100 text-blue-800",
                        time: "19h30 - 20h00",
                      },
                      {
                        label: "Séance dirigée",
                        color: "bg-orange-100 text-orange-800",
                        time: "20h00 - 21h00",
                      },
                    ]}
                  />
                  <CardTimeTable
                    day="Vendredi"
                    sessions={[
                      {
                        label: "Perfectionnement",
                        color: "bg-green-100 text-green-800",
                        time: "18h30 - 20h00",
                      },
                      {
                        label: "Libre",
                        color: "bg-blue-100 text-blue-800",
                        time: "20h00 - 22h00",
                      },
                    ]}
                  />
                  <CardTimeTable
                    day="Samedi"
                    sessions={[
                      {
                        label: "Baby ping",
                        color: "bg-pink-100 text-pink-800",
                        time: "9h00 - 10h00",
                      },
                      {
                        label: "Groupe jeunes",
                        color: "bg-red-100 text-red-800",
                        time: "10h00 - 11h30",
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
            {/* Colonne droite : Contact Rapide */}
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-4">Contact Rapide</h2>
              <div className="space-y-4">
                <div className="flex flex-col items-start bg-gray-50 p-3 border border-gray-100 rounded-lg">
                  <p className="text-md text-gray-400">Président</p>
                  <h3 className="text-lg font-semibold mb-1">
                    Blanchard Pierre
                  </h3>
                  <p className="text-md text-gray-600">
                    blanchard.pb@orange.fr
                  </p>
                  <p className="text-md text-gray-600">06 70 03 87 39</p>
                </div>
                <div className="flex flex-col items-start bg-gray-50 p-3 border border-gray-100 rounded-lg">
                  <p className="text-md text-gray-400">Secrétaire</p>
                  <h3 className="text-lg font-semibold mb-1">
                    Steiner Mathieu
                  </h3>
                  <p className="text-md text-gray-600">matst.ms@gmail.com</p>
                  <p className="text-md text-gray-600">06 73 51 56 99</p>
                </div>
                <div className="flex flex-col items-start bg-gray-50 p-3 border border-gray-100 rounded-lg">
                  <p className="text-md text-gray-400">Entraîneur</p>
                  <h3 className="text-lg font-semibold mb-1">Barbe Antoine</h3>
                  <p className="text-md text-gray-600">toine2251@gmail.com</p>
                  <p className="text-md text-gray-600">06 45 97 63 67</p>
                </div>
                <button className="w-full flex items-center justify-center gap-2 border rounded-lg p-3 hover:bg-gray-100 font-medium transition-colors">
                  <Mail className="w-4 h-4" />
                  Nous Contacter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
