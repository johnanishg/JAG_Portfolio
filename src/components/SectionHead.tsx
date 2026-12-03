import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

type Props = {
  index: string;
  kicker: string;
  titleId: string;
  title: ReactNode;
  intro?: ReactNode;
};

export default function SectionHead({ index, kicker, titleId, title, intro }: Props) {
  return (
    <div className={styles.head}>
      <p className={styles.kicker}>
        <span>{index}</span>
        {kicker}
      </p>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </div>
  );
}
