import { PrivateSection } from '../../components/PrivateSection/PrivateSection.jsx';
import { Section } from '../../components/Section/Section.jsx';
import styles from './SofiePage.module.css';

export function SofiePage() {
  return (
    <>
      <Section
        eyebrow="Underside"
        title="Sofie"
        intro="Dette er en eksempel-side som viser hvordan du kan kombinere åpent og innlogget innhold på samme URL."
      >
        <div className={styles.pageGrid}>
          <article className={styles.publicCard}>
            <span className={styles.badge}>Åpent</span>
            <h3>Offentlig innhold</h3>
            <p>
              Her kan du legge tekst, bilder eller lenker som alle kan se. Rediger denne filen i
              GitHub-editoren eller i WebStorm: <code>src/pages/SofiePage/SofiePage.jsx</code>.
            </p>
          </article>

          <PrivateSection title="Privat Sofie-innhold">
            <p>
              Her kan du senere hente private data fra et API eller Firebase/Firestore etter at
              brukeren er logget inn.
            </p>
          </PrivateSection>
        </div>
      </Section>
    </>
  );
}
