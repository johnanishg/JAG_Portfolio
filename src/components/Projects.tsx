import { projectGroups } from "@/content/profile";
import { accentVar } from "./accent";
import { ArrowUpRightIcon } from "./Icons";
import SectionHead from "./SectionHead";
import styles from "./Projects.module.css";

export default function Projects() {
  // Numbering runs on across groups: 01, 02, 03 | 04, 05 …
  let n = 0;

  return (
    <section id="projects" className={`container ${styles.section}`} aria-labelledby="projects-title">
      <SectionHead
        index="03"
        kicker="Projects"
        titleId="projects-title"
        title={
          <>
            Stuff I&apos;ve <span className="hl">built</span>
          </>
        }
        intro="Products I build at IT Catalyst, open-source libraries on PyPI, and the ML systems that got me here."
      />
      {projectGroups.map((group) => (
        <div key={group.id} className={styles.group} aria-labelledby={`${group.id}-title`} role="group">
          <div className={styles.groupHead}>
            <h3 id={`${group.id}-title`} className={styles.groupTitle}>
              {group.title}
            </h3>
            <p className={styles.groupIntro}>{group.intro}</p>
          </div>
          <ul className={styles.grid} data-count={group.projects.length}>
            {group.projects.map((p) => {
              n += 1;
              return (
                <li key={p.title} className={`card ${styles.project}`} style={accentVar(p.accent)}>
                  <div className={styles.bar}>
                    <span>
                      {String(n).padStart(2, "0")} · {p.label}
                    </span>
                    {p.links ? (
                      <span className={styles.links}>
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener">
                            <span className="sr-only">{p.title} </span>
                            {l.label}
                            <ArrowUpRightIcon />
                          </a>
                        ))}
                      </span>
                    ) : null}
                  </div>
                  <div className={styles.body}>
                    <h4 className={styles.title}>{p.title}</h4>
                    <p className={styles.kind}>{p.kind}</p>
                    <ul className={styles.points}>
                      {p.points.map((pt) => (
                        <li key={pt.slice(0, 32)}>{pt}</li>
                      ))}
                    </ul>
                    {p.install ? <code className={styles.install}>$ {p.install}</code> : null}
                    <ul className={styles.tags} aria-label="Tags">
                      {p.tags.map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
