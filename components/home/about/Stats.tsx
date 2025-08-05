import styles from "./stats.module.scss";
import { AiFillCode, AiFillSmile } from "react-icons/ai";
import { Reveal } from "@/components/utils/Reveal";

export const Stats = () => {
  return (
    <div className={styles.stats}>
      <Reveal>
        <div className={styles.statColumn}>
          <h4>
            <AiFillCode size="2.4rem" color="var(--brand)" />
            <span>Use at work</span>
          </h4>
          <div className={styles.statGrid}>
            <span className="chip">HTML</span>
            <span className="chip">CSS</span>
            <span className="chip">TailWind</span>
            <span className="chip">JavaScript</span>
            <span className="chip">TypeScript</span>
            <span className="chip">React.Js</span>
            <span className="chip">Next.Js</span>
            <span className="chip">Node.Js</span>
            <span className="chip">Nest.Js</span>
            <span className="chip">Express.Js</span>
            <span className="chip">PHP</span>
            <span className="chip">Git</span>
            <span className="chip">WordPress</span>
            <span className="chip">REST APIs</span>
            <span className="chip">Redis</span>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={styles.statColumn}>
          <h4>
            <AiFillSmile size="2.4rem" color="var(--brand)" />
            <span>Use for fun</span>
          </h4>
          <div className={styles.statGrid}>
            <span className="chip">Linux</span>
            <span className="chip">Tech Blogs</span>
            <span className="chip">Vercel</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
