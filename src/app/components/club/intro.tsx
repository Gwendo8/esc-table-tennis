import IntroSection from "../introSection";

export default function Intro() {
  return (
    <div className="container mx-auto px-4 pt-7">
      <div className="grid items-center">
        <IntroSection
          badgeText="Depuis 1985"
          badgeColor="red"
          title="Le Club"
          subtitle="Découvrez notre club de tennis de table, un lieu de passion et de convivialité"
        />
      </div>
    </div>
  );
}
