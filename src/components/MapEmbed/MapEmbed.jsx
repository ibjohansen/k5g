import styles from './MapEmbed.module.css';

const defaultAddress = 'Kirkehaugsveien 5G, 0283 Oslo, Norge';

export function createOpenStreetMapUrl(address = defaultAddress) {
  const query = encodeURIComponent(address);
  return `https://www.openstreetmap.org/export/embed.html?bbox=10.6600%2C59.9125%2C10.6905%2C59.9258&layer=mapnik&marker=59.9189%2C10.6754&query=${query}`;
}

export function createOpenStreetMapLink(address = defaultAddress) {
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(address)}`;
}

export function MapEmbed({ address = defaultAddress }) {
  return (
    <div className={styles.mapCard}>
      <iframe
        title={`Kart som viser ${address}`}
        src={createOpenStreetMapUrl(address)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className={styles.mapFooter}>
        <strong>{address}</strong>
        <a href={createOpenStreetMapLink(address)} target="_blank" rel="noreferrer">
          Åpne kart
        </a>
      </div>
    </div>
  );
}
