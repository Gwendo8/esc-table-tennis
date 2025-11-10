import IntroSection from "../introSection";

export default function Intro() {
  return (
    <div className="container mx-auto px-4 pt-7">
      <div className="grid items-center">
        <IntroSection
          badgeText="Organisation"
          badgeColor="red"
          title={
            <>
              Comité <span className="text-red-600">Directeur</span>
            </>
          }
          subtitle="Découvrez les membres qui font vivre notre club au quotidien"
        />
      </div>
    </div>
  );
}
