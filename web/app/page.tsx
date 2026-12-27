import { FeaturedLessonSection } from "@/components/home/featured-lesson-section";
import { HeroSection } from "@/components/home/hero-section";
import { Navbar } from "@/components/navbar";
import { HomeFooter } from "@/components/home/home-footer";
import { LibrarySection } from "@/components/home/library-section";

export default function Home() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar />
      <main
        id="home"
        className="container flex min-h-svh max-w-7xl flex-col justify-center py-18"
      >
        <HeroSection />
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
          <FeaturedLessonSection />
          <LibrarySection />
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
