import { ModeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <>
      <main className="container">
        <div className="h-16 flex justify-between items-center">
          <span>Spellbook</span>
          <ModeToggle />
        </div>
      </main>
    </>
  );
}
