import { GenFirstView } from "@/components/gen-first-view";
import { InfoAccessSection } from "@/components/info-access-section";
import { MenuSection } from "@/components/menu-section";
import { SpaceSection } from "@/components/space-section";

export default function Home() {
  return (
    <main>
      <GenFirstView />
      <MenuSection />
      <SpaceSection />
      <InfoAccessSection />
    </main>
  );
}
