import {
  Truck,
  Coffee,
  Wrench,
  Castle as Whistle,
  Users,
  Home,
  Globe,
  Facebook,
  Instagram,
  UsersRound,
} from "lucide-react";
import ActivityMembersCard from "./components/activityMembersCard";

export default function RespActivity() {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col gap-4 items-center text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Responsables des Activités
        </h2>
        <p className="text-lg text-gray-600 max-w-xl">
          Les membres qui assurent le bon fonctionnement du club
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <ActivityMembersCard
            icon={Truck}
            title="Déplacement"
            name="Yürgen ZEIMET"
          />
          <ActivityMembersCard
            icon={Coffee}
            title="Responsable des boissons"
            name="Frédéric PHILIPPI"
          />
          <ActivityMembersCard
            icon={Wrench}
            title="Equipements et matériel"
            name="Jürgen ZEIMET / Dominique RIOTTE"
          />
          <ActivityMembersCard
            icon={Whistle}
            title="Commission d'arbitrage et organisation des manifestations sportives"
            name="Vincent BLANCHARD"
          />
          <ActivityMembersCard
            icon={Users}
            title="Commission technique"
            name="Nicolas HEBERLE (DEJEPS)"
          />
          <ActivityMembersCard
            icon={Users}
            title="Adjoint bénévole de l'Entraîneur"
            name="Nicolas HEBERLE (DEJEPS) / Thomas PHILIPPI (ER) / Pierre BLANCHARD / Simone BLANCHARD"
          />
          <ActivityMembersCard
            icon={Home}
            title="Intendance des manifestations sportives"
            name="Simone BLANCHARD"
          />
          <ActivityMembersCard
            icon={Globe}
            title="Site internet"
            name="Jürgen ZEIMET"
          />
          <ActivityMembersCard
            icon={Facebook}
            title="Mise à jour de la page Facebook"
            name="Nicolas MANGEAT"
          />
          <ActivityMembersCard
            icon={Instagram}
            title="Mise à jour de la page Instagram"
            name="Claire BREVETTI"
          />
          <ActivityMembersCard
            icon={UsersRound}
            title="Représentant des parents"
            name="Sophie BARTHEN / Emilie NAUDIN"
          />
        </div>
      </div>
    </div>
  );
}
