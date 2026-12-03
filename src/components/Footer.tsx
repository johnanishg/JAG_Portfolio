import { profile } from "@/content/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  // Rendered on the server for each request, so the year is always current.
  const year = new Date().getFullYear();
  return (
    <footer className={`container ${styles.footer}`}>
      <p>
        © {year} {profile.name} · Founder,{" "}
        <a href={profile.company.url} target="_blank" rel="noopener">
          {profile.company.name}
        </a>
      </p>
      <a href="#home" className={styles.top}>
        Back to top ↑
      </a>
    </footer>
  );
}
