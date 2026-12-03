import { about } from "@/content/profile";
import { accentVar } from "./accent";
import SectionHead from "./SectionHead";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`container ${styles.section}`} aria-labelledby="about-title">
      <SectionHead
        index="01"
        kicker="About"
        titleId="about-title"
        title={
          <>
            A bit{" "}
            <span className="hl" data-accent="mint">
              about
            </span>{" "}
            me
          </>
        }
      />
      <div className={styles.grid}>
        <div className={styles.text}>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <ul className={styles.comps} aria-label="Core competencies">
          {about.competencies.map((c) => (
            <li key={c.title} className={`card ${styles.comp}`} style={accentVar(c.accent)}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
