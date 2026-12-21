import {Link} from 'react-router-dom';
const specials=[['Greek salad','$12.99','🥗','Lettuce, peppers, olives and feta with garlic croutons.'],
['Bruschetta','$5.99','🍅','Grilled bread with garlic, salt and olive oil.'],
['Lemon dessert','$5.00','🍰','Made from grandma’s recipe.']];
const reviews=[['Guest one',5],['Guest two',4],['Guest three',5]];
export default function Home(){return <>
<section className="hero"><div><h1>Little Lemon</h1><h2>Chicago</h2>
<p>A family-owned Mediterranean restaurant serving traditional recipes with a modern twist.</p>
<Link className="btn" to="/booking">Reserve a table</Link></div><div className="art" role="img" aria-label="Lemon">🍋</div></section>
<section id="menu"><div className="row"><h2>This week’s specials</h2><Link className="btn" to="/order">Order online</Link></div>
<div className="cards">{specials.map(([n,p,i,d])=><article key={n}><div className="art" aria-hidden="true">{i}</div><h3>{n}</h3><b>{p}</b><p>{d}</p></article>)}</div></section>
<section className="reviews"><h2>Testimonials</h2><div className="cards">{reviews.map(([n,s])=><article key={n}><p aria-label={s+' out of 5 stars'}>{'★'.repeat(s)}</p><h3>{n}</h3><p>Sample review text.</p></article>)}</div></section>
<section id="about"><h2>About us</h2><p>The owners’ story and photos go here.</p></section></>}
