import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  Layers3,
  Palette,
  Sparkles,
  Languages,
  FileCode2,
  Image as ImageIcon,
  Users,
  GraphStar,
  BookBookmark,
} from "lucide-react";
import { Footer } from "@/components/footer";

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

const currentFeatures = [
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

const plannedFeatures = [
  {
    icon: FileCode2,
    title: "MDX lesson authoring",
    text: "A planned content workflow will let lessons be written in Markdown with JSX components (MDX), then rendered as rich, blog-like lesson pages with interactive React elements where useful.",
  },
  {
    icon: Languages,
    title: "Internationalization (i18n)",
    text: "Internationalization is on the backlog so the interface and learning content can support additional languages as the project grows.",
  },
];

const imageCredits = [
  {
    file: "/01.jpg",
    category: "Programming Languages",
    photographer: "Fotis Fotopoulos",
    photographerUrl:
      "https://unsplash.com/@ffstop?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
    photoUrl:
      "https://unsplash.com/photos/black-computer-keyboard-DuHKoV44prg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
  },
  {
    file: "/02.jpg",
    category: "Computer Science",
    photographer: "Francesco Vantini",
    photographerUrl:
      "https://unsplash.com/@brostvarta?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
    photoUrl:
      "https://unsplash.com/photos/black-and-silver-electronic-device-ZavLsrP4CDI?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
  },
  {
    file: "/03.jpg",
    category: "Networking",
    photographer: "Albert Stoynov",
    photographerUrl:
      "https://unsplash.com/@albertstoynov?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
    photoUrl:
      "https://unsplash.com/photos/a-close-up-of-a-network-with-wires-connected-to-it-dyUp7WPu5q4?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
  },
  {
    file: "/04.jpg",
    category: "Cybersecurity",
    photographer: "Kevin Ache",
    photographerUrl:
      "https://unsplash.com/@kevinache?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
    photoUrl:
      "https://unsplash.com/photos/a-rack-of-servers-in-a-server-room-2JJ3wBHu4_0?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText",
  },
];

export default function PlatformDocsPage() {
  return (
    <>
      <main className="relative mx-auto w-full max-w-7xl pt-5 pb-10">
        <article className="max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium">
            <BookBookmark className="size-4 text-primary" aria-hidden="true" />
            Platform guide
          </div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            How Spellbook is built
          </h1>
          <p className="mt-5 text-muted-foreground">
            Spellbook is a web application for organizing and presenting
            learning material. This guide describes the main technologies and
            the way they fit together, then walks through the platform features
            visible to a learner. The implementation will change as the library
            grows; this page records the current direction rather than promising
            a fixed architecture.
          </p>

          <section
            aria-labelledby="stack-title"
            className="mt-10 py-10 border-t"
          >
            <h2
              id="stack-title"
              className="font-heading text-2xl font-semibold tracking-tight"
            >
              Technology stack
            </h2>
            <p className="mt-3 text-muted-foreground">
              The stack combines a React application framework, typed component
              code, a shared styling system, and focused libraries for interface
              behavior and code presentation.
            </p>
            <dl className="mt-5 divide-y border bg-card">
              {technologies.map(([name, description]) => (
                <div
                  key={name}
                  className="grid gap-1 p-4 sm:grid-cols-[12rem_1fr] sm:gap-5 sm:p-5"
                >
                  <dt className="text-sm font-semibold">{name}</dt>
                  <dd className="text-sm text-muted-foreground">
                    {description}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="features-title" className="py-10 border-t">
            <h2
              id="features-title"
              className="font-heading text-2xl font-semibold tracking-tight"
            >
              Features and roadmap
            </h2>
            <p className="mt-3 text-muted-foreground">
              Spellbook is growing alongside its learning library. This section
              separates features readers can use now from ideas that are still
              on the backlog.
            </p>

            <h3 className="mt-7 text-sm font-semibold">Available now</h3>
            <div className="mt-6 space-y-7">
              {currentFeatures.map(({ icon: Icon, title, text }) => (
                <section key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      {title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{text}</p>
                  </div>
                </section>
              ))}
            </div>

            <h3 className="mt-8 text-sm font-semibold">Planned</h3>
            <div className="mt-4 divide-y border bg-card">
              {plannedFeatures.map(({ icon: Icon, title, text }) => (
                <section
                  key={title}
                  className="grid gap-3 p-4 sm:grid-cols-[2.25rem_1fr] sm:gap-4 sm:p-5"
                >
                  <span className="grid size-10 place-items-center bg-primary text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-heading text-base font-semibold">
                      {title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="scope-title"
            className="border bg-muted/20 p-5"
          >
            <h2 id="scope-title" className="font-heading text-lg font-semibold">
              What learners can use today
            </h2>
            <p className="mt-2 text-muted-foreground">
              The current experience includes a home page with featured learning
              material and topic categories, navigation into learning paths,
              reusable lesson and code presentation components, a responsive
              docs sidebar, and a light/dark theme control. The lesson library
              is an ongoing project, so its coverage will expand as new material
              is written.
            </p>
          </section>

          <section
            aria-labelledby="resources-title"
            className="mt-10 pt-10 border-t"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <GraphStar className="size-4 text-primary" aria-hidden="true" />
              Credits and acknowledgements
            </div>
            <h2
              id="resources-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight"
            >
              Resources and contributors
            </h2>
            <p className="mt-3 text-muted-foreground">
              Spellbook is built with help from open-source tools and creative
              resources. This section records outside work used in the project
              and recognizes people who contribute to it.
            </p>

            <div className="mt-5 space-y-5">
              <section className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center bg-primary text-white">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    Interface and animation
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    The home page Vortex background is adapted from the Vortex
                    component by{" "}
                    <a
                      href="https://ui.aceternity.com/components/vortex"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      Aceternity UI
                    </a>
                    . The implementation is maintained in the project as a local
                    component and uses Motion and Simplex Noise.
                  </p>
                </div>
              </section>

              <section className="flex gap-4 border-t pt-5">
                <span className="grid size-10 shrink-0 place-items-center bg-primary text-white">
                  <ImageIcon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">Images</h3>
                  <p className="mt-2 text-muted-foreground">
                    The home page category images are credited to their
                    photographers on Unsplash:
                  </p>
                  <ul className="mt-4 divide-y border bg-card">
                    {imageCredits.map(
                      ({
                        file,
                        category,
                        photographer,
                        photographerUrl,
                        photoUrl,
                      }) => (
                        <li
                          key={`${file}-${category}`}
                          className="grid gap-1 p-3 text-sm sm:grid-cols-[12rem_1fr] sm:gap-4 sm:p-4"
                        >
                          <div>
                            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                              {file}
                            </code>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {category}
                            </p>
                          </div>
                          <p className="flex items-center gap-1 text-muted-foreground">
                            <span>Photo by</span>
                            <Link
                              href={photographerUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-primary underline underline-offset-4"
                            >
                              {photographer}
                            </Link>
                            <span>on</span>
                            <Link
                              href={photoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-primary underline underline-offset-4"
                            >
                              Unsplash
                            </Link>
                          </p>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </section>

              <section className="flex gap-4 border-t pt-5">
                <span className="grid size-10 shrink-0 place-items-center bg-primary text-white">
                  <Users className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    Contributors
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Spellbook is maintained by Frans Jesky. As others
                    contribute, their names and contributions will be added
                    here, with a link to a profile or contribution when
                    available.
                  </p>
                </div>
              </section>
            </div>
          </section>

          <section className="mt-5 w-full flex justify-between items-center text-sm font-medium">
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              Docs overview
            </Link>

            <Link
              href="/docs/about-spellbook"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              About Spellbook
              <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
