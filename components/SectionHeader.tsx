import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  index?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  id,
  index,
}: SectionHeaderProps) {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.sectionMarker}>
        {index ? <span>{index}</span> : null}
        <p>{eyebrow}</p>
      </div>
      <div>
        <h2 id={id}>{title}</h2>
        {description ? <p className={styles.sectionDescription}>{description}</p> : null}
      </div>
    </div>
  );
}
