import { education, skills } from "@/content/profile";
import { accentVar } from "./accent";
import SectionHead from "./SectionHead";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className={`container ${styles.section}`} aria-labelledby="skills-title">
      <SectionHead
        index="04"
        kicker="Skills & education"
        titleId="skills-title"
        title={
          <>
            My{" "}
            <span className="hl" data-accent="lilac">
              toolbox
            </span>
          </>
        }
      />
      <div className={styles.grid}>
        {skills.map((s) => (
          <article key={s.category} className={`card ${styles.group}`} style={accentVar(s.accent)}>
            <h3>{s.category}</h3>
            <ul>
              {s.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <article className={`card ${styles.education}`}>
          <h3>Education</h3>
          <p className={styles.degree}>{education.degree}</p>
          <p>{education.school}</p>
          <p className={styles.meta}>
            {education.period} · {education.grade}
          </p>
          <p className={styles.meta}>Coursework: {education.coursework}</p>
        </article>
      </div>
    </section>
  );
}
