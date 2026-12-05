import SectionHeader from "./ui/section-header";
import { getGalleryAssets, type GalleryAsset } from "@/lib/hygraph";
import GalleryGrid from "./ui/gallery-grid";

// Fallback images used when no assets are tagged "gallery" in Hygraph yet.
// Remove once real photos are uploaded and tagged.
const FALLBACK_IMAGES: GalleryAsset[] = [
  {
    id: "fallback-1",
    url: "https://images.pexels.com/photos/18919384/pexels-photo-18919384.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 540,
    height: 360,
    fileName: "community-outreach.jpeg",
    alt: "Community members gathered during a foundation outreach program",
  },
  {
    id: "fallback-2",
    url: "https://images.pexels.com/photos/19233298/pexels-photo-19233298.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 540,
    fileName: "youth-mentorship.jpeg",
    alt: "Young people taking part in an education and mentorship session",
  },
  {
    id: "fallback-3",
    url: "https://images.pexels.com/photos/12958468/pexels-photo-12958468.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 360,
    fileName: "women-empowerment.jpeg",
    alt: "Women connecting through a community empowerment initiative",
  },
  {
    id: "fallback-4",
    url: "https://images.pexels.com/photos/36976924/pexels-photo-36976924.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 540,
    height: 360,
    fileName: "charity-event.jpeg",
    alt: "A participant smiling during a local charity event",
  },
  {
    id: "fallback-5",
    url: "https://images.pexels.com/photos/19978754/pexels-photo-19978754.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 540,
    fileName: "volunteer-support.jpeg",
    alt: "Volunteers supporting a hands-on community program",
  },
  {
    id: "fallback-6",
    url: "https://images.pexels.com/photos/30900415/pexels-photo-30900415.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 360,
    fileName: "family-support.jpeg",
    alt: "Foundation work supporting young women and families",
  },
  {
    id: "fallback-7",
    url: "https://images.pexels.com/photos/34885189/pexels-photo-34885189.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 540,
    height: 360,
    fileName: "outreach-work.jpeg",
    alt: "A community moment from the foundation's outreach work",
  },
  {
    id: "fallback-8",
    url: "https://images.pexels.com/photos/36710527/pexels-photo-36710527.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 540,
    fileName: "resilience-program.jpeg",
    alt: "People participating in a local resilience program",
  },
  {
    id: "fallback-9",
    url: "https://images.pexels.com/photos/34056447/pexels-photo-34056447.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 540,
    height: 360,
    fileName: "field-work.jpeg",
    alt: "A participant photographed during foundation field work",
  },
  {
    id: "fallback-10",
    url: "https://images.pexels.com/photos/36834297/pexels-photo-36834297.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 360,
    fileName: "community-activity.jpeg",
    alt: "Local community members engaged in a shared activity",
  },
  {
    id: "fallback-11",
    url: "https://images.pexels.com/photos/36659832/pexels-photo-36659832.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 360,
    height: 360,
    fileName: "community-programming.jpeg",
    alt: "A community member supported by foundation programming",
  },
  {
    id: "fallback-12",
    url: "https://images.pexels.com/photos/36828837/pexels-photo-36828837.jpeg?auto=compress&cs=tinysrgb&w=360",
    width: 540,
    height: 360,
    fileName: "impact-initiative.jpeg",
    alt: "People gathering for a community impact initiative",
  },
];

async function Gallery() {
  const hygraphAssets = await getGalleryAssets();
  // Use Hygraph images if available; fall back to placeholders otherwise.
  const images = hygraphAssets.length > 0 ? hygraphAssets : FALLBACK_IMAGES;

  return (
    <section className="overflow-hidden">
      <div className="pt-8 lg:pt-12 xl:pt-14">
        <div className="container">
          <SectionHeader title="Our Work in Action" />
          <p className="max-w-4xl text-base leading-relaxed text-muted-foreground md:text-lg">
            A glimpse into the communities, programs, and people we support.
          </p>
        </div>

        <GalleryGrid images={images} />
      </div>
    </section>
  );
}

export default Gallery;
