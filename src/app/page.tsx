import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { OurStory } from "@/components/OurStory";
import { SignatureDishes } from "@/components/SignatureDishes";
import { FullMenu } from "@/components/FullMenu";
import { Experience } from "@/components/Experience";
import { Gallery } from "@/components/Gallery";
import { LocationHours } from "@/components/LocationHours";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-ivory text-ink">
        <Navbar />
        <main>
          <Hero />
          <OurStory />
          <SignatureDishes />
          <FullMenu />
          <Experience />
          <Gallery />
          <LocationHours />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
