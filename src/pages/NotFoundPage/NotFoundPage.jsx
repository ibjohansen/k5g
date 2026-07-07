import { Link } from 'react-router-dom';
import { Section } from '../../components/Section/Section.jsx';

export function NotFoundPage() {
  return (
    <Section eyebrow="404" title="Fant ikke siden" intro="Denne siden finnes ikke ennå.">
      <Link className="button button-primary" to="/">
        Til forsiden
      </Link>
    </Section>
  );
}
