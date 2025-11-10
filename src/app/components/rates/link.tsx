import Card from "./components/card";

export default function Link() {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          img="/img/comite.jpg"
          title="Comité Directeur"
          description="Rencontrez les membres qui dirigent notre club et découvrez leur engagement"
          href="/committee"
        />
        <Card
          img="/img/deplacement.jpg"
          title="Déplacements"
          description="Remboursement des frais de déplacement"
          href="/le-club/deplacement"
        />
        <Card
          img="/img/tarif.jpg"
          title="Tarifs"
          description="Tarifs de la ou les licences"
          href="/rates"
        />
      </div>
    </div>
  );
}
