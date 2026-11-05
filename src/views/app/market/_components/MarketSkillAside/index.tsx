import type { MarketSkillAsideProps } from './index.type';
import styles from './style.module.scss';

function MarketSkillAside({ metaTitle, linksTitle, metaItems, links }: MarketSkillAsideProps) {
  return (
    <aside className={styles.aside}>
      <section className={styles.block}>
        <h2 className={styles.title}>{metaTitle}</h2>
        <ul className={styles.metaList}>
          {metaItems.map((item) => (
            <li key={item.label} className={styles.metaRow}>
              <span className={styles.metaLabel}>{item.label}</span>
              <span className={styles.metaValue}>{item.value}</span>
            </li>
          ))}
        </ul>
      </section>

      {links.length > 0 ? (
        <section className={styles.block}>
          <h2 className={styles.title}>{linksTitle}</h2>
          <ul className={styles.linkList}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className={styles.link}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </aside>
  );
}

export default MarketSkillAside;
