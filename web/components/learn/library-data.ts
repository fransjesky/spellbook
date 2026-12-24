export interface LearningPath {
  id: string;
  title: string;
  mark: string;
  category: string;
  description: string;
  searchTerms?: string[];
  chapters?: number;
  difficulty: number;
  href?: string;
  cover: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: "rust",
    title: "Rust",
    mark: "rs",
    category: "Programming Languages",
    description:
      "Build a strong foundation in Rust, from variables and ownership to writing reliable systems software.",
    searchTerms: ["Variables and Mutability", "Ownership"],
    chapters: 19,
    difficulty: 3,
    href: "/learn/rust",
    cover: "from-orange-500 via-orange-700 to-rose-950",
  },
  {
    id: "python",
    title: "Python",
    mark: "py",
    category: "Programming Languages",
    description:
      "Explore expressive syntax, core programming ideas, and practical ways to build with Python.",
    difficulty: 1,
    cover: "from-sky-500 via-blue-700 to-indigo-950",
  },
  {
    id: "javascript",
    title: "JavaScript",
    mark: "js",
    category: "Programming Languages",
    description:
      "Get to know the language of the web, from its fundamentals to interactive applications.",
    difficulty: 2,
    cover: "from-amber-400 via-yellow-600 to-orange-950",
  },
  {
    id: "typescript",
    title: "TypeScript",
    mark: "ts",
    category: "Programming Languages",
    description:
      "Learn how static types can make JavaScript projects clearer and easier to maintain.",
    difficulty: 3,
    cover: "from-blue-500 via-blue-700 to-slate-950",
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
  },
  {
    id: "java",
    title: "Java",
    mark: "java",
    category: "Programming Languages",
    description:
      "Learn object-oriented programming and build a foundation in a widely used, versatile language.",
    difficulty: 3,
    cover: "from-red-500 via-rose-800 to-slate-950",
  },
  {
    id: "php",
    title: "PHP",
    mark: "php",
    category: "Programming Languages",
    description:
      "Understand the language behind a large part of the web and how to create dynamic applications.",
    difficulty: 2,
    cover: "from-indigo-400 via-blue-700 to-slate-950",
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
  },
];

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
