import { profile } from "@/content/profile";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
      <div className={styles.box}>
        <p className={styles.kicker}>
          <span>05</span>Contact
        </p>
        <h2 id="contact-title" className={styles.title}>
          Got something to{" "}
          <span className="hl" data-accent="lilac">
            build?
          </span>
        </h2>
        <p className={styles.lede}>
          A project, a role, or just want to say hi — my inbox is open and I&apos;ll get back to you.
        </p>
        <div className={styles.actions}>
          <a className="btn btn--ink" href={`mailto:${profile.email}`}>
            <MailIcon /> {profile.email}
          </a>
          <a className="btn" href={profile.phoneHref}>
            <PhoneIcon /> {profile.phone}
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener">
            <GithubIcon /> GitHub
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
        <p className={styles.company}>
          Company work?{" "}
          <a href={profile.company.url} target="_blank" rel="noopener">
            {profile.company.name}
            <ArrowUpRightIcon />
          </a>
        </p>
      </div>
    </section>
  );
}
