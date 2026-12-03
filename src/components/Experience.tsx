import { experience } from "@/content/profile";
import { accentVar } from "./accent";
import { ArrowUpRightIcon } from "./Icons";
import SectionHead from "./SectionHead";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={`container ${styles.section}`} aria-labelledby="experience-title">
      <SectionHead
        index="02"
        kicker="Experience"
        titleId="experience-title"
        title={
          <>
            Where I&apos;ve{" "}
            <span className="hl" data-accent="coral">
              worked
            </span>
          </>
        }
      />
      <ol className={styles.list}>
        {experience.map((job) => (
          <li key={`${job.org}-${job.role}`} className={`card ${styles.job}`} style={accentVar(job.accent)}>
            <div className={styles.side}>
              <span className={styles.period}>{job.period}</span>
              {job.location ? <span className={styles.location}>{job.location}</span> : null}
            </div>
            <div className={styles.main}>
              <h3 className={styles.role}>{job.role}</h3>
              <p className={styles.org}>
                {job.orgUrl ? (
                  <a href={job.orgUrl} target="_blank" rel="noopener">
                    {job.org}
                    <ArrowUpRightIcon />
                  </a>
                ) : (
                  job.org
                )}
              </p>
              {job.note ? <p className={styles.note}>{job.note}</p> : null}
              <ul className={styles.points}>
                {job.points.map((p) => (
                  <li key={p.slice(0, 32)}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
