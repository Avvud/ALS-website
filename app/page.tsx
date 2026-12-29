import HeroStage from "@/components/HeroStage";
import Statement from "@/components/Statement";
import BuildStage from "@/components/BuildStage";
import Explorer from "@/components/Explorer";
import Gallery from "@/components/Gallery";
import Enquiry from "@/components/Enquiry";
import { services } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HeroStage />
      <Statement />
      <BuildStage />
      <Explorer title={services[0].itemsTitle} lead="Pick the part of the building. We will show you how we treat it." items={services[0].items} service="waterproofing" />
      <Gallery />
      <Enquiry />
    </>
  );
}
