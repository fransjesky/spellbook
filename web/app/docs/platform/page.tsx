import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  Layers3,
  Palette,
  Sparkles,
} from "lucide-react";

const technologies = [
  [
    "Next.js 16",
    "The App Router provides the page and layout structure, routing, and server rendering.",
  ],
  [
    "React 19",
    "The interface is composed from reusable React components, with client components used where interaction requires them.",
  ],
  [
    "TypeScript",
    "Type annotations help keep component props and application code consistent as the project grows.",
  ],
  [
    "Tailwind CSS 4",
    "Utility classes and theme tokens provide the responsive layout, color system, and component styling.",
  ],
  [
    "shadcn/ui and Base UI",
    "Composable primitives support the sidebar, navigation, dialogs, buttons, and other interactive elements.",
  ],
  [
    "Shiki",
    "Code examples can be rendered with language-aware syntax highlighting.",
  ],
  [
    "Motion and Simplex Noise",
    "Motion utilities and noise generation power the animated visual treatment used on the home page.",
  ],
];

const areas = [
  {
    icon: Layers3,
    title: "Page and component structure",
    text: "The site uses the Next.js App Router. Route-level pages live under app/, while reusable interface pieces are grouped in components/. The shared root layout owns the page shell, fonts, and theme provider; individual routes supply their own content and layout.",
  },
  {
    icon: Palette,
    title: "Design system and themes",
    text: "Tailwind theme variables define shared background, foreground, border, primary, and sidebar colors. Components use those tokens so light and dark themes stay consistent. The docs route uses the shadcn sidebar pattern and a responsive reading column.",
  },
  {
    icon: Braces,
    title: "Learning content and code",
    text: "The home page introduces featured material and topic areas. Code-oriented lessons can use the shared code block and Shiki highlighting utilities, with language grammars loaded for the examples the project supports.",
  },
  {
    icon: Sparkles,
    title: "Interaction and visual details",
    text: "The sidebar supports desktop collapse and a mobile sheet, and the theme control switches appearance. Motion and generated noise add the animated visual treatment on the landing page without changing the reading flow of documentation.",
  },
];

export default function PlatformDocsPage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-7xl py-10">
      <article className="max-w-7xl">
        <Link
          href="/docs"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" /> Documentation
          overview
        </Link>
        <p className="text-sm font-medium text-primary">Platform guide</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          How Spellbook is built
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
          Spellbook is a web application for organizing and presenting learning
          material. This guide describes the main technologies and the way they
          fit together, then walks through the platform features visible to a
          learner. The implementation will change as the library grows; this
          page records the current direction rather than promising a fixed
          architecture.
        </p>

        <section className="mt-12 border-t pt-9" aria-labelledby="stack-title">
          <h2
            id="stack-title"
            className="font-heading text-2xl font-semibold tracking-tight"
          >
            Technology stack
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            The stack combines a React application framework, typed component
            code, a shared styling system, and focused libraries for interface
            behavior and code presentation.
          </p>
          <dl className="mt-6 divide-y rounded-xl border bg-card">
            {technologies.map(([name, description]) => (
              <div
                key={name}
                className="grid gap-1 p-4 sm:grid-cols-[12rem_1fr] sm:gap-5 sm:p-5"
              >
                <dt className="text-sm font-semibold">{name}</dt>
                <dd className="text-sm leading-6 text-muted-foreground">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="architecture-title"
        >
          <h2
            id="architecture-title"
            className="font-heading text-2xl font-semibold tracking-tight"
          >
            How the pieces fit together
          </h2>
          <div className="mt-6 space-y-7">
            {areas.map(({ icon: Icon, title, text }) => (
              <section key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section
          className="mt-12 rounded-xl border bg-muted/30 p-5 sm:p-6"
          aria-labelledby="scope-title"
        >
          <h2 id="scope-title" className="font-heading text-lg font-semibold">
            What learners can use today
          </h2>
          <p className="mt-2 leading-7 text-muted-foreground">
            The current experience includes a home page with featured learning
            material and topic categories, navigation into learning paths,
            reusable lesson and code presentation components, a responsive docs
            sidebar, and a light/dark theme control. The lesson library is an
            ongoing project, so its coverage will expand as new material is
            written.
          </p>
        </section>

        <div className="mt-10 border-t pt-5">
          <Link
            href="/docs/about-spellbook"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Next: About Spellbook{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </main>
  );
}
