import { Link } from 'react-router-dom';
import { AuthPanel } from '../../components/AuthPanel/AuthPanel.jsx';
import { Hero } from '../../components/Hero/Hero.jsx';
import { InfoGrid } from '../../components/InfoGrid/InfoGrid.jsx';
import { MapEmbed } from '../../components/MapEmbed/MapEmbed.jsx';
import { PrivateSection } from '../../components/PrivateSection/PrivateSection.jsx';
import { Section } from '../../components/Section/Section.jsx';
import { siteContent } from '../../content/siteContent.js';
import styles from './HomePage.module.css';

export function HomePage() {
  const address = `${siteContent.address.street}, ${siteContent.address.postalCode} ${siteContent.address.city}, ${siteContent.address.country}`;

  const infoItems = [
    {
      icon: '📍',
      title: 'Adresse',
      text: address,
    },
    {
      icon: '✉️',
      title: 'Kontakt',
      text: siteContent.contactEmail,
      href: `mailto:${siteContent.contactEmail}`,
    },
    {
      icon: '🏡',
      title: 'Her bor',
      text: siteContent.residents.join(', '),
    },
  ];

  return (
    <>
      <Hero
        eyebrow="Velkommen til"
        title="K5G"
        intro={siteContent.intro}
        imageSrc={siteContent.houseImage}
        imageAlt="Bilde av huset i Kirkehaugsveien 5G"
      >
        <a className="button button-primary" href={`mailto:${siteContent.contactEmail}`}>
          Kontakt oss
        </a>
        <Link className="button button-secondary" to="/sofie">
          Se Sofie-siden
        </Link>
      </Hero>

      <Section
        eyebrow="Åpen informasjon"
        title="Kort, nyttig og lett å finne"
        intro="Forsiden er laget for offentlig informasjon. Private ting bør hentes bak innlogging senere, ikke ligge hardkodet i frontend."
      >
        <InfoGrid items={infoItems} />
      </Section>

      <Section eyebrow="Kart" title="Finn frem" intro="Kartet bruker OpenStreetMap-embed og krever ingen egen API-nøkkel.">
        <MapEmbed address={address} />
      </Section>

      <Section
        eyebrow="Innlogging"
        title="Klar for Google og Facebook"
        intro="Firebase-konfigurasjonen kan legges til når du vil. Inntil da viser appen tydelig at innlogging ikke er aktivert."
      >
        <div className={styles.authGrid}>
          <AuthPanel />
          <PrivateSection title="Privat forsideinnhold">
            <p>Dette er et eksempel på innhold som kun vises etter innlogging.</p>
          </PrivateSection>
        </div>
      </Section>
    </>
  );
}
