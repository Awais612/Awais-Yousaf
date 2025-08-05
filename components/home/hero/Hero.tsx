import Image from "next/image";
import { motion } from "framer-motion";
import { StandardButton } from "@/components/buttons/StandardButton";
import { Reveal } from "@/components/utils/Reveal";
import { DotGrid } from "./DotGrid";
import styles from "./hero.module.scss";
import Profile from "@/public/ME.jpeg";

export const Hero = () => {
  return (
    <section className={`section-wrapper ${styles.hero}`}>
      <div className={styles.heroGrid}>
        <div className={styles.copyWrapper}>
          <Reveal>
            <h3 className={styles.title}>
              Hi, I&apos;m Awais Yousaf<span>.</span>
            </h3>
          </Reveal>
          <Reveal>
            <h2 className={styles.subTitle}>
              I&apos;m a <span>Software Engineer</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.aboutCopy}>
              Results-driven Full Stack Engineer with hands-on experience
              building scalable, high-performance web applications. Proficient
              in JavaScript and TypeScript across modern frameworks like React,
              Next.js, and NestJS, with additional experience in Python (Django)
              and PHP (WordPress). Skilled in performance optimization, SEO, and
              third-party integrations (Stripe, PayPal, Square). Adept at
              transforming legacy systems into modern architectures, with a
              focus on clean code, responsive design, and efficient API
              development. Collaborative team player with a growth mindset and a
              strong foundation in computer science.
            </p>
          </Reveal>
          <Reveal>
            <StandardButton
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView()
              }
            >
              Contact me
            </StandardButton>
          </Reveal>
        </div>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Image
            className={styles.profile}
            src={Profile}
            priority
            alt="Awais Yousaf | Software Engineer"
            width={250}
            height={250}
          />
        </motion.div>
      </div>
      <DotGrid />
    </section>
  );
};
