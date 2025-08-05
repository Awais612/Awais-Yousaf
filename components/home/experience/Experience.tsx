import { SectionHeader } from "@/components/utils/SectionHeader";
import { ExperienceItem } from "./ExperienceItem";

export const Experience = () => {
  return (
    <section className="section-wrapper" id="experience">
      <SectionHeader title="Experience" dir="l" />
      {experience.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  );
};

const experience = [
  {
    title: "WeTechnoids",
    position: "Associate Software Engineer",
    time: "July 2024 – Present",
    location: "Lahore, Pakistan",
    description:
      "Migrated a legacy PHP platform to a modern headless architecture using Next.js and WordPress, improving scalability and performance. Developed responsive, SEO-optimized UIs and collaborated on scalable API design. Conducted Lighthouse audits and implemented Redis caching to boost load speed by 30%.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Redis",
      "WordPress",
      "Prisma",
      "PostgreSQL",
      "Lighthouse",
      "Git",
    ],
  },
  {
    title: "Freelance",
    position: "Full Stack Developer",
    time: "Oct 2022 – Jun 2024",
    location: "Remote",
    description:
      "Built custom web solutions for diverse clients using modern stacks. Delivered WooCommerce stores with Elementor, developed finance service sites with integrated tax calculators, and focused on performance, SEO, and responsive design across projects.",
    tech: [
      "JavaScript",
      "WordPress",
      "WooCommerce",
      "Elementor",
      "HTML/CSS",
      "Git",
    ],
  },
  {
    title: "Tech Vista",
    position: "PHP Developer Intern",
    time: "June 2023 – Aug 2023",
    location: "Remote",
    description:
      "Contributed to dynamic PHP-based web applications, optimized SQL queries, and assisted in maintaining server-side logic. Focused on debugging and enhancing backend performance.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Git"],
  },
];
