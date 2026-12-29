import HeroStage from "@/components/HeroStage";
import Statement from "@/components/Statement";
import BuildStage from "@/components/BuildStage";
import Explorer from "@/components/Explorer";
import Gallery from "@/components/Gallery";
import Enquiry from "@/components/Enquiry";

export default function Home() {
  return (
    <>
      <HeroStage />
      <Statement />
      <BuildStage />
      <Explorer service="waterproofing" all />
      <Gallery />
      <Enquiry />
    </>
  );
}
