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
    key: 'stickers',
    title: 'A sheet of temporary tattoos',
    text: 'Tiny illustrated temporary tattoos to match the charms.',
    image: '/goodies/tattoos.png',
  },
  {
    key: 'recipe',
    title: 'A French recipe card',
    text: 'A different little recipe in every box, collect them all.',
    image: '/goodies/recipe-card.png',
  },
  {
    key: 'spoon',
    title: 'A gold spoon',
    text: 'A decorative spoon for scooping, with Rue’s paw print on every lid.',
    image: '/goodies/spoon.png',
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
        A random collectible charm, a sheet of temporary tattoos, a French recipe card, and a gold spoon.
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
