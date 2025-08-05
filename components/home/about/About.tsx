import { MyLinks } from "@/components/nav/components/MyLinks";
import { Reveal } from "@/components/utils/Reveal";
import { SectionHeader } from "@/components/utils/SectionHeader";
import styles from "./about.module.scss";
import { Stats } from "./Stats";
import { AiOutlineArrowRight } from "react-icons/ai";

export const About = () => {
  return (
    <section id="about" className="section-wrapper">
      <SectionHeader title="About" dir="l" />
      <div className={styles.about}>
        <div>
          <Reveal>
            <p className={`${styles.aboutText} ${styles.highlightFirstLetter}`}>
              Howdy! I&apos;m Muhammad Awais Yousaf Butt, and I&apos;m a
              Software Engineer.
              <br />
              <br />I specialize in building high-performance web applications
              using React, Next.js, TypeScript, and NestJS—backed by PostgreSQL
              and Prisma. With a strong focus on clean architecture and
              responsive UI, I turn complex requirements into elegant, scalable
              solutions.
            </p>
          </Reveal>

          <Reveal>
            <p className={styles.aboutText}>
              I have hands-on experience optimizing performance with Redis,
              integrating third-party services like Stripe, PayPal, and Square,
              and modernizing legacy systems into headless architectures.
              Whether it&apos;s server-side rendering or full-stack development,
              I bring precision, performance, and maintainability to every
              project.
            </p>
          </Reveal>

          <Reveal>
            <p className={styles.aboutText}>
              I&apos;m always eager to explore new technologies, take on
              meaningful challenges, and contribute to impactful projects. If
              you&apos;re looking for a developer who writes scalable code and
              thinks like a product engineer—let&apos;s connect! 🔗
            </p>
          </Reveal>

          <Reveal>
            <div className={styles.links}>
              <div className={styles.linksText}>
                <span>My links</span>
                <AiOutlineArrowRight />
              </div>
              <MyLinks />
            </div>
          </Reveal>
        </div>
        <Stats />
      </div>
    </section>
  );
};
