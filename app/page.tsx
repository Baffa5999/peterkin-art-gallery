import GalleryPage from "@/components/gallery-page";
import { cms } from "@/lib/cms";

export default async function Page() {
  const entries = await cms.getEntries("artworks");
  const artworks = entries
    .map((entry) => entry.data)
    .sort((first, second) => first.order - second.order);

  return <GalleryPage artworks={artworks} />;
}
