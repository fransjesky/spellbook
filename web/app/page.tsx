import { FeaturedLessonSection } from "@/components/home/featured-lesson-section";
import { HeroSection } from "@/components/home/hero-section";
import { HomeHeader } from "@/components/home/home-header";
import { LibrarySection } from "@/components/home/library-section";

export default function Home() {
  return (
    <div className="min-h-svh bg-background">
      <HomeHeader />
      <main
        id="home"
        className="container h-[calc(100svh-4rem)] max-w-7xl py-18 flex flex-col justify-center"
      >
        <HeroSection />
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
          <FeaturedLessonSection />
          <LibrarySection />
        </div>
      </main>
    </div>
  );
}
