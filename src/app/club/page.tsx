import History from "../components/club/history";
import Intro from "../components/club/intro";
import Link from "../components/rates/link";
import Localization from "../components/club/localization";
import TimeTables from "../components/club/timeTables";
import NavBar from "../components/navBar";

export default function Club() {
  return (
    <div className="min-h-screen bg-background bg-gradient-to-br from-gray-50 to-red-50 overflow-hidden">
      <NavBar />
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28">
        <Intro />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <History />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <Localization />
      </section>

      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <TimeTables />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <Link />
      </section>
    </div>
  );
}
