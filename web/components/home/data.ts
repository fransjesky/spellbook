import { Code2, Cpu, Network, ShieldCheck, type LucideIcon } from "lucide-react";

export interface Category {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}

export const categories: Category[] = [
  {
    title: "Programming Languages",
    description:
      "Learn languages through their syntax, core concepts, idioms, and practical examples.",
    image: "/01.jpg",
    imageAlt: "A code editor open on a desktop monitor",
    icon: Code2,
  },
  {
    title: "Computer Science",
    description:
      "Explore the ideas behind computing, from algorithms and data structures to operating systems.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: Cpu,
  },
  {
    title: "Networking & Systems",
    description:
      "See how computers communicate and how the systems behind software work.",
    image: "/03.jpg",
    imageAlt: "Network cables connected to a router",
    icon: Network,
  },
  {
    title: "Cloud & Cybersecurity",
    description:
      "Understand cloud infrastructure, secure practices, and the principles of protecting software.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: ShieldCheck,
  },
];
