import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FeaturedLessonSection } from "@/components/home/featured-lesson-section";
import { HeroSection } from "@/components/home/hero-section";
import { LibrarySection } from "@/components/home/library-section";

export default function Home() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar sticky />
      <div className="min-h-[95svh] flex flex-col items-center justify-center">
        <main
          id="home"
          className="container flex max-w-7xl flex-col justify-center pt-5 pb-10"
        >
          <HeroSection />
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
            <FeaturedLessonSection />
            <LibrarySection />
          </div>
        </main>

        <div className="hidden lg:block w-full">
          <Footer fixed />
        </div>
        <div className="block lg:hidden w-full">
          <Footer />
        </div>
      </div>
    </div>
  );
}
