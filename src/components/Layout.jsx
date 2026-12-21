import {Link} from 'react-router-dom';
const pages=[['Home','/'],['About','/#about'],['Menu','/#menu'],['Reservations','/booking'],['Order online','/order'],['Login','/login']];
const Links=()=><ul>{pages.map(([n,to])=><li key={n}><Link to={to}>{n}</Link></li>)}</ul>;
export const Nav=()=><nav aria-label="Main"><Link to="/" className="logo">🍋 Little Lemon</Link><Links/></nav>;
export const Footer=()=><footer><strong>🍋 Little Lemon</strong><nav aria-label="Footer"><Links/></nav>
<address>Chicago, IL<br/>Contact details to be supplied</address><p>Social links to be supplied</p></footer>;
