import MemberCard from "./components/membersCard";

export default function StatutoryMembers() {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col gap-4 items-center text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Membres Statuaires
        </h2>
        <p className="text-lg text-gray-600 max-w-xl">
          Les membres du bureau qui dirigent le club
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MemberCard
          name="Pierre Blanchard"
          role="Président"
          image="/img/pierre.jpg"
        />
        <MemberCard
          name="Thomas Philippi"
          role="Vice-Président"
          image="/img/thomas.jpg"
        />
        <MemberCard
          name="Audrey Lutz"
          role="Trésorière"
          image="/img/audrey.png"
        />
        <MemberCard
          name="Mathieu Steiner"
          role="Secrétaire"
          image="/img/mathieu.png"
        />
      </div>
    </div>
  );
}
