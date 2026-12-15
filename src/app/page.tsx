import WorldMap from "@/components/map/WorldMap";
import { getGalleryImages } from "@/lib/gallery";

export default function Home() {
  return (
    <main>
      {/* Map labels with an entry here show a small preview of their page on hover. */}
      <WorldMap previews={{ ate: getGalleryImages("ate").slice(0, 6) }} />
    </main>
  );
}
