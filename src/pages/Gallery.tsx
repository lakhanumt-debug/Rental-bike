import MasonryGallery from "../components/gallery/MasonryGallery";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import { galleryImages, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Gallery() {
  usePageTitle("Gallery");

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Premium rides, scenic routes, and showroom details."
        text="Explore the visual world of Rental Point through city mobility, touring escapes, electric routes, and fleet care moments."
        image={media.galleryHero}
      />
      <section className="section sectionAlt">
        <div className="container">
          <SectionHeader
            eyebrow="Responsive Masonry Gallery"
            title="Tap any image to open the lightbox."
            text="The gallery is lazy-loaded and ready to be powered by a CMS or media service later."
          />
          <MasonryGallery images={galleryImages} />
        </div>
      </section>
    </>
  );
}