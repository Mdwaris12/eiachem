import SearchBox from "@/components/search/SearchBox";
import HeroMolecule from "@/components/three/HeroMolecule";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { homeConfig } from "@/config/home";
import styles from "./Hero.module.css";

/**
 * Home page hero: headline, search, actions, live stats and the 3D molecule.
 * `stats` is a list of { value, label }.
 */
export default function Hero({ stats }) {
  const { hero } = homeConfig;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden="true" />

      <Container className={styles.grid}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.pulse} aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleStart} <span className={styles.highlight}>{hero.titleHighlight}</span>
          </h1>

          <p className={styles.description}>{hero.description}</p>

          <div className={styles.search}>
            <SearchBox size="lg" tone="dark" showExamples />
          </div>

          <div className={styles.actions}>
            <Button href={hero.primaryAction.href} size="lg">
              {hero.primaryAction.label}
              <Icon name="arrowRight" size={18} />
            </Button>
            <Button href={hero.secondaryAction.href} size="lg" variant="outlineLight">
              {hero.secondaryAction.label}
            </Button>
          </div>
        </div>

        <div className={styles.visual}>
          <HeroMolecule className={styles.molecule} />
        </div>

        {stats.length > 0 ? (
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </section>
  );
}
