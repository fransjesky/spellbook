import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  LockKeyhole,
  Network,
  Radio,
  Server,
  Smartphone,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  href: string;
  showOnHome?: boolean;
}

export const categories: Category[] = [
  {
    title: "Programming Languages",
    description:
      "Learn languages through their syntax, core concepts, idioms, and practical examples.",
    image: "/01.jpg",
    imageAlt: "A code editor open on a desktop monitor",
    icon: Code2,
    href: "/learn?category=Programming%20Languages",
  },
  {
    title: "Computer Science",
    description:
      "Explore algorithms, data structures, and the core ideas behind computing.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: Cpu,
    href: "/learn?category=Computer%20Science",
  },
  {
    title: "Networking",
    description:
      "See how computers communicate and how data moves across connected devices.",
    image: "/03.jpg",
    imageAlt: "Network cables connected to a router",
    icon: Network,
    href: "/learn?category=Networking",
  },
  {
    title: "Systems",
    description:
      "Understand the operating systems and infrastructure that keep software running.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: Server,
    href: "/learn?category=Systems",
    showOnHome: false,
  },
  {
    title: "Cloud",
    description:
      "Explore cloud platforms, infrastructure, and the ideas behind deployment.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: Cloud,
    href: "/learn?category=Cloud",
    showOnHome: false,
  },
  {
    title: "Cybersecurity",
    description:
      "Learn security principles, common threats, and practical ways to protect software.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: LockKeyhole,
    href: "/learn?category=Cybersecurity",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Explore the ideas and methods behind systems that learn from data.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: BrainCircuit,
    href: "/learn?category=AI%20%26%20Machine%20Learning",
    showOnHome: false,
  },
  {
    title: "Databases",
    description:
      "Learn how data is modeled, stored, queried, and managed reliably.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: Database,
    href: "/learn?category=Databases",
    showOnHome: false,
  },
  {
    title: "Internet of Things",
    description:
      "Discover how connected devices sense, communicate, and act in the world.",
    image: "/03.jpg",
    imageAlt: "Network cables connected to a router",
    icon: Radio,
    href: "/learn?category=Internet%20of%20Things",
    showOnHome: false,
  },
  {
    title: "Mobile Development",
    description:
      "Explore the foundations of building useful experiences for mobile devices.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: Smartphone,
    href: "/learn?category=Mobile%20Development",
    showOnHome: false,
  },
  {
    title: "Linux & Command Line",
    description:
      "Learn the Linux environment and command-line skills used across modern computing.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: Terminal,
    href: "/learn?category=Linux%20%26%20Command%20Line",
    showOnHome: false,
  },
  {
    title: "Web Development",
    description:
      "Understand the languages and browser technologies that power the web.",
    image: "/01.jpg",
    imageAlt: "A code editor open on a desktop monitor",
    icon: Code2,
    href: "/learn?category=Web%20Development",
    showOnHome: false,
  },
  {
    title: "Software Engineering",
    description:
      "Explore the methods that help teams design, test, and maintain software.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: Database,
    href: "/learn?category=Software%20Engineering",
    showOnHome: false,
  },
];
