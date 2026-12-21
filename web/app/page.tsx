import { FeaturedLessonSection } from "@/components/home/featured-lesson-section";
import { HeroSection } from "@/components/home/hero-section";
import { HomeHeader } from "@/components/home/home-header";
import { HomeFooter } from "@/components/home/home-footer";
import { LibrarySection } from "@/components/home/library-section";
import { Vortex } from "@/components/ui/vortex";

export default function Home() {
  return (
    <div className="min-h-svh bg-background">
      <Vortex
        rangeY={250}
        rangeSpeed={6}
        className="min-h-svh flex w-full flex-col items-center justify-center md:px-10"
      >
        <HomeHeader />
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
      </Vortex>
    </div>
  );
}
