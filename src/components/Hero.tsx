import Image from "next/image";
import { profile } from "@/content/profile";
import { ArrowRightIcon, ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <a className={styles.chip} href={profile.company.url} target="_blank" rel="noopener">
          <i aria-hidden="true" />
          Founder, {profile.company.name}
          <ArrowUpRightIcon />
        </a>
        <h1 id="hero-title" className={styles.title}>
          Hi, I&apos;m {profile.firstName}. I build software businesses <span className="hl">run on</span> — and
          ML that runs{" "}
          <span className="hl" data-accent="lilac">
            leaner.
          </span>
        </h1>
        <p className={styles.lede}>
          Founder of {profile.company.name} and {profile.employer.role} at {profile.employer.name},{" "}
          {profile.location.split(",")[0]}. ERP &amp; Tally integrations, React Native apps, and open-source GPU memory
          tooling for PyTorch.
        </p>
        <div className={styles.actions}>
          <a className="btn btn--ink" href="/projects">
            See my work <ArrowRightIcon />
          </a>
          <a className="btn" href="/contact">
            Get in touch
          </a>
        </div>
        <ul className={styles.socials} aria-label="Elsewhere">
          <li>
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub">
              <GithubIcon />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailIcon />
            </a>
          </li>
        </ul>
      </div>

      <figure className={styles.card}>
        <Image
          src="/JAG.jpeg"
          alt={`Portrait of ${profile.name}`}
          width={653}
          height={1063}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 60rem) 78vw, 26rem"
        />
        <figcaption className={styles.name}>
          <span>{profile.name}</span>
          <span>{profile.location.split(",")[0]} ✦</span>
        </figcaption>
        <span className={`${styles.sticker} ${styles.founder}`}>
          Founder @ {profile.company.short}
        </span>
        <span className={`${styles.sticker} ${styles.job}`}>Software Engineer @ {profile.employer.name}</span>
      </figure>
    </section>
  );
}
