import { Link } from 'react-router-dom';

const SPECIALS = [
  {
    name: 'Greek salad',
    price: '$12.99',
    icon: '🥗',
    description: 'Lettuce, peppers, olives and feta with garlic croutons.',
  },
  {
    name: 'Bruschetta',
    price: '$5.99',
    icon: '🍅',
    description: 'Grilled bread with garlic, salt and olive oil.',
  },
  {
    name: 'Lemon dessert',
    price: '$5.00',
    icon: '🍰',
    description: 'Made from grandma’s recipe.',
  },
];

// Placeholder reviews until real ones are available.
const REVIEWS = [
  { name: 'Guest one', stars: 5 },
  { name: 'Guest two', stars: 4 },
  { name: 'Guest three', stars: 5 },
];

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p>
          A family-owned Mediterranean restaurant serving traditional recipes
          with a modern twist.
        </p>
        <Link className="btn" to="/booking">
          Reserve a table
        </Link>
      </div>
      <div className="art" role="img" aria-label="Lemon">
        🍋
      </div>
    </section>
  );
}

function Specials() {
  return (
    <section id="menu">
      <div className="row">
        <h2>This week’s specials</h2>
        <Link className="btn" to="/order">
          Order online
        </Link>
      </div>

      <div className="cards">
        {SPECIALS.map(({ name, price, icon, description }) => (
          <article key={name}>
            <div className="art" aria-hidden="true">
              {icon}
            </div>
            <h3>{name}</h3>
            <b>{price}</b>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="reviews">
      <h2>Testimonials</h2>
      <div className="cards">
        {REVIEWS.map(({ name, stars }) => (
          <article key={name}>
            <p role="img" aria-label={`${stars} out of 5 stars`}>
              {'★'.repeat(stars)}
            </p>
            <h3>{name}</h3>
            <p>Sample review text.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About us</h2>
      <p>The owners’ story and photos go here.</p>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Specials />
      <Testimonials />
      <About />
    </>
  );
}