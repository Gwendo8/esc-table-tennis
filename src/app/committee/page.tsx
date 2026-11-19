import HonoraryMembers from "../components/committee/honoraryMembers";
import Intro from "../components/committee/intro";
import RespActivity from "../components/committee/respActivity";
import StatutoryMembers from "../components/committee/statutoryMembers";
import NavBar from "../components/navBar";

export default function Committee() {
  return (
    <div className="min-h-screen bg-background bg-gradient-to-br from-gray-50 to-red-50 overflow-hidden">
      <NavBar />
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28">
        <Intro />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <StatutoryMembers />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <RespActivity />
      </section>
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-300 to-transparent my-2"></div>
      <section className="py-12">
        <HonoraryMembers />
      </section>
    </div>
  );
}
