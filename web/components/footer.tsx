interface FooterProps {
  fixed?: boolean;
}

export const Footer = ({ fixed = false }: FooterProps) => (
  <footer
    className={`${fixed ? "fixed" : "relative"} bottom-0 left-0 h-10 w-full flex flex-col items-center justify-center`}
  >
    <div className="container mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 text-xs sm:flex-row">
      <span>© 2026 Spellbook </span>
      <span>·</span>
      <span>MIT License</span>
    </div>
  </footer>
);
