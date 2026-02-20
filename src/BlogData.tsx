import type { BlogPost } from "./types";

export const BlogData: BlogPost[] = [
  {
    id: 1,
    title: "How to Land Your First Internship as a Student",
    slug: "how-to-land-your-first-internship",
    excerpt:
      "A complete guide for students looking to secure their first internship, even without prior experience.",
    content:
      "Landing your first internship can feel overwhelming, especially if you don't have experience. Start by building small projects, improving your CV, and applying consistently. Networking and LinkedIn optimization also play a huge role...",
    author: "InternHub Team",
    category: "Career Tips",
    date: "2026-02-12",
    readTime: "5 min read",
    image: "/images/blog/internship-guide.jpg",
    featured: true
  },
  {
    id: 2,
    title: "Top 5 Skills Companies Look for in Interns",
    slug: "top-5-skills-companies-look-for",
    excerpt:
      "Discover the key skills companies prioritize when selecting internship candidates.",
    content:
      "Companies value problem-solving skills, communication, teamwork, adaptability, and technical knowledge. Building these skills through projects and collaboration will make you stand out...",
    author: "Admin",
    category: "Industry Insights",
    date: "2026-02-15",
    readTime: "4 min read",
    image: "/images/blog/skills.jpg",
    featured: false
  },
  {
    id: 3,
    title: "How to Build a CV That Gets Internship Interviews",
    slug: "build-cv-that-gets-interviews",
    excerpt:
      "Learn how to structure your CV to increase your chances of landing interviews.",
    content:
      "A strong CV should highlight your projects, technical skills, and measurable achievements. Avoid long paragraphs and focus on clarity. Tailor your CV for each application...",
    author: "InternHub Editorial",
    category: "CV & Resume",
    date: "2026-02-18",
    readTime: "6 min read",
    image: "/images/blog/cv-guide.jpg",
    featured: false
  }
];
