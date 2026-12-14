import { Link } from 'react-router-dom';
import './in-the-box.css';

type Goodie = {
  key: string;
  title: string;
  text: string;
  image: string;
};

const GOODIES: Goodie[] = [
  {
    key: 'charm',
    title: 'A collectible charm',
    text: 'One random charm in every box. About 1 in 10 is a rare glitter gold Rue charm.',
    image: '/goodies/charm.png',
  },
  {
    key: 'spoon',
    title: 'A gold spoon',
    text: 'A decorative spoon for scooping from the jar.',
    image: '/goodies/spoon.png',
  },
  {
    key: 'paw',
    title: 'Rue’s paw print',
    text: 'Rue’s signature paw print, in gold on every lid.',
    image: '/goodies/paw-print.png',
  },
];

type Props = {
  /** Compact renders a single quiet line, for use inside the product modal. */
  compact?: boolean;
  /** Show a link to the shop. Used on the home page. */
  showShopLink?: boolean;
};

export default function InTheBox({ compact = false, showShopLink = false }: Props) {
  if (compact) {
    return (
      <p className="itb-compact">
        <span className="itb-compact-label">In every box</span>
        A random collectible charm, a gold spoon, and Rue’s paw print on every lid.
      </p>
    );
  }

  return (
    <section className="itb" aria-labelledby="itb-title">
      <header className="itb-head">
        <span className="itb-eyebrow">Little extras</span>
        <h2 id="itb-title">In every box</h2>
        <p>Pretty, a little pointless, and entirely the point.</p>
      </header>

      <ul className="itb-grid">
        {GOODIES.map((g) => (
          <li key={g.key} className="itb-card">
            <span className="itb-art">
              <img
                src={g.image}
                alt=""
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </span>
            <h3>{g.title}</h3>
            <p>{g.text}</p>
          </li>
        ))}
      </ul>

      {showShopLink && (
        <div className="itb-cta">
          <Link to="/products" className="itb-link">
            Shop the collection
          </Link>
        </div>
      )}
    </section>
  );
}