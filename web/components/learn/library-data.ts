export interface LearningPath {
  id: string;
  title: string;
  mark: string;
  category: string;
  description: string;
  searchTerms?: string[];
  chapters?: number;
  difficulty: number;
  cover: string;
  available: boolean;
  unavailableReason?: "planned" | "updating" | "retired";
}

export const learningPaths: LearningPath[] = [
  {
    id: "rust",
    title: "Rust",
    mark: "RS",
    category: "Programming Languages",
    description:
      "Build a strong foundation in Rust, from variables and ownership to writing reliable systems software.",
    searchTerms: ["Variables and Mutability", "Ownership"],
    chapters: 19,
    difficulty: 3,
    cover: "from-orange-500 via-orange-700 to-rose-950",
    available: true,
  },
  {
    id: "python",
    title: "Python",
    mark: "PY",
    category: "Programming Languages",
    description:
      "Explore expressive syntax, core programming ideas, and practical ways to build with Python.",
    difficulty: 1,
    cover: "from-sky-500 via-blue-700 to-indigo-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "javascript",
    title: "JavaScript",
    mark: "JS",
    category: "Programming Languages",
    description:
      "Get to know the language of the web, from its fundamentals to interactive applications.",
    difficulty: 2,
    cover: "from-amber-400 via-yellow-600 to-orange-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "typescript",
    title: "TypeScript",
    mark: "TS",
    category: "Programming Languages",
    description:
      "Learn how static types can make JavaScript projects clearer and easier to maintain.",
    difficulty: 3,
    cover: "from-blue-500 via-blue-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "c",
    title: "C",
    mark: "C",
    category: "Programming Languages",
    description:
      "Study a foundational language and understand memory, compilation, and low-level computing.",
    difficulty: 4,
    cover: "from-teal-500 via-cyan-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "csharp",
    title: "C#",
    mark: "C#",
    category: "Programming Languages",
    description:
      "Follow the foundations of C# and its modern approach to application development.",
    difficulty: 2,
    cover: "from-violet-500 via-violet-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "cpp",
    title: "C++",
    mark: "C++",
    category: "Programming Languages",
    description:
      "Explore a powerful systems language through its core concepts and evolving features.",
    difficulty: 5,
    cover: "from-indigo-500 via-indigo-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "java",
    title: "Java",
    mark: "Java",
    category: "Programming Languages",
    description:
      "Learn object-oriented programming and build a foundation in a widely used, versatile language.",
    difficulty: 3,
    cover: "from-red-500 via-rose-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "php",
    title: "PHP",
    mark: "PHP",
    category: "Programming Languages",
    description:
      "Understand the language behind a large part of the web and how to create dynamic applications.",
    difficulty: 2,
    cover: "from-indigo-400 via-blue-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "algorithms-data-structures",
    title: "Algorithms & Data Structures",
    mark: "A·D",
    category: "Computer Science",
    description:
      "Explore the structures used to organize data and the algorithms that work with them.",
    difficulty: 3,
    cover: "from-emerald-500 via-teal-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    mark: "OS",
    category: "Systems",
    description:
      "Study processes, memory, filesystems, and the foundations that let software run.",
    difficulty: 4,
    cover: "from-cyan-500 via-sky-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "networking-fundamentals",
    title: "Networking Fundamentals",
    mark: "NET",
    category: "Networking",
    description:
      "Learn how devices communicate, how data moves, and what common network protocols do.",
    difficulty: 2,
    cover: "from-cyan-400 via-blue-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "cloud-fundamentals",
    title: "Cloud Fundamentals",
    mark: "CLD",
    category: "Cloud",
    description:
      "Build an understanding of cloud services, infrastructure, and the ideas behind deployment.",
    difficulty: 2,
    cover: "from-sky-400 via-indigo-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "cybersecurity-foundations",
    title: "Cybersecurity Foundations",
    mark: "SEC",
    category: "Cybersecurity",
    description:
      "Get to know core security principles, common threats, and practical ways to reduce risk.",
    difficulty: 3,
    cover: "from-fuchsia-500 via-purple-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "iot-fundamentals",
    title: "IoT Fundamentals",
    mark: "IoT",
    category: "Internet of Things",
    description:
      "Learn how sensors, embedded devices, networks, and cloud services work together in connected products.",
    difficulty: 2,
    cover: "from-lime-500 via-emerald-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "machine-learning-foundations",
    title: "Machine Learning Foundations",
    mark: "ML",
    category: "AI & Machine Learning",
    description:
      "Build an introduction to datasets, model training, evaluation, and the ideas behind machine learning.",
    difficulty: 3,
    cover: "from-violet-500 via-fuchsia-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "database-fundamentals",
    title: "Database Fundamentals",
    mark: "DB",
    category: "Databases",
    description:
      "Explore data modeling, relational databases, SQL, and the principles of reliable data storage.",
    difficulty: 2,
    cover: "from-amber-500 via-orange-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "devops-foundations",
    title: "Cloud DevOps & Reliability",
    mark: "CI/CD",
    category: "Cloud",
    description:
      "Explore cloud deployment workflows, delivery automation, observability, and the practices behind reliable services.",
    difficulty: 2,
    cover: "from-orange-500 via-rose-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    mark: "APP",
    category: "Mobile Development",
    description:
      "Explore the foundations of mobile interfaces, app architecture, device APIs, and responsive interaction.",
    difficulty: 2,
    cover: "from-pink-500 via-rose-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "linux",
    title: "Linux Operating System",
    mark: "LINUX",
    category: "Linux & Command Line",
    description:
      "Learn the Linux filesystem, users and permissions, processes, packages, and the essentials of working in a Unix-like environment.",
    difficulty: 1,
    cover: "from-amber-500 via-orange-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "command-line-essentials",
    title: "Command Line Essentials",
    mark: "CLI",
    category: "Linux & Command Line",
    description:
      "Build confidence navigating directories, inspecting files, combining commands, and automating everyday tasks in a shell.",
    difficulty: 1,
    cover: "from-emerald-500 via-teal-700 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "web-development",
    title: "Web Development Foundations",
    mark: "WEB",
    category: "Web Development",
    description:
      "Bring HTML, CSS, browser behavior, and JavaScript together to understand how the modern web is built.",
    difficulty: 1,
    cover: "from-cyan-500 via-blue-700 to-indigo-950",
    available: false,
    unavailableReason: "planned",
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    mark: "SE",
    category: "Software Engineering",
    description:
      "Study design, testing, collaboration, and maintenance practices that help software remain dependable as it grows.",
    difficulty: 3,
    cover: "from-violet-500 via-indigo-800 to-slate-950",
    available: false,
    unavailableReason: "planned",
  },
];

export const unavailableReasonLabels = {
  planned: "Planned",
  updating: "Under revision",
  retired: "Retired",
} as const;

export const difficultyLabels = [
  "",
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
  "Master",
];

export const sortOptions = [
  { id: "az", label: "A to Z" },
  { id: "za", label: "Z to A" },
  { id: "easy", label: "Beginner to Master" },
  { id: "hard", label: "Master to Beginner" },
] as const;

export type SortOrder = (typeof sortOptions)[number]["id"];
