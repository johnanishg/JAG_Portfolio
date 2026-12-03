import { marquee } from "@/content/profile";
import styles from "./Marquee.module.css";

export default function Marquee() {
  // The list is rendered twice so the strip can loop without a gap.
  const items = [...marquee, ...marquee];
  return (
    <div className={styles.band} aria-label={`Stack: ${marquee.join(", ")}`} role="img">
      <div className={styles.track} aria-hidden="true">
        {items.map((item, i) => (
          <span key={i}>
            <b>✦</b>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
