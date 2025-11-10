import { MapPin, Clock, Mail, Phone, CheckCircle2 } from "lucide-react";

export default function Localization() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold flex justify-center items-center gap-2">
          <MapPin className="w-10 h-10 text-red-600" />
          Localisation
        </h1>
        <p className="text-lg text-gray-600">Venez nous rendre visite</p>
        <div className="bg-white border border-gray-100 shadow-md rounded-2xl max-w-6xl p-8 mx-auto">
          <div className="flex flex-col">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
              {/* Colonne gauche : adresse + infos */}
              <div className="flex-1">
                <div className="mb-8">
                  <h2 className="text-xl font-bold mb-2 text-left">
                    Notre adresse
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-left">
                    Gymnase Paul Verlaine
                    <br />
                    6 rue Paul Verlaine
                    <br />
                    57380 Faulquemont
                  </p>
                </div>
                <div className="grid gap-4 text-gray-700 text-left">
                  <div className="flex items-center gap-3">
                    <Mail className="text-red-600 w-5 h-5" />
                    <span>contact@ttfaulquemont.fr</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-red-600 w-5 h-5" />
                    <span>03 87 90 74 45</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="text-red-600 w-5 h-5" />
                    <span>Ouvert du lundi au samedi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-red-600 w-5 h-5" />
                    <span>Parking gratuit sur place</span>
                  </div>
                </div>
              </div>
              {/* Colonne droite : carte */}
              <div className="flex-1 w-full">
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-md">
                  <iframe
                    title="Localisation du club"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2614.301864394159!2d6.607279215679968!3d49.04758497930737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4794d8f0b0b5a13b%3A0x2dd9a6b819fb4e6a!2s6%20Rue%20Paul%20Verlaine%2C%2057380%20Faulquemont!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
            {/* Section galerie */}
            <h2 className="text-xl font-bold mb-4 text-left mt-10">
              Notre salle
            </h2>
            <div className="flex gap-4">
              <img
                src="/img/galerie1.jpg"
                alt="Salle du club"
                className="w-1/3 object-cover rounded-xl shadow-md h-64"
              />
              <img
                src="/img/galerie2.jpg"
                alt="Salle du club"
                className="w-1/3 object-cover rounded-xl shadow-md h-64"
              />
              <img
                src="/img/galerie3.jpeg"
                alt="Salle du club"
                className="w-1/3 object-cover rounded-xl shadow-md h-64"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
