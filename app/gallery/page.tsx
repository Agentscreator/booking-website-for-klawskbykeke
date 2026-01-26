import { Header } from "@/components/header";
import { Gallery } from "@/components/gallery";
import { Footer } from "@/components/footer";

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Gallery />
      </main>
      <Footer />
    </>
  );
}