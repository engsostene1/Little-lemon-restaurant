import {useState} from 'react';

const menu=[['Greek salad',12.99],['Bruschetta',5.99],['Lemon dessert',5]];

export function Order(){
  const [cart,setCart]=useState({});
  const [done,setDone]=useState(false);
  const change=(n,by)=>{
    setDone(false);
    setCart(c=>({...c,[n]:Math.min(10,Math.max(0,(c[n]||0)+by))}));
  };
  const total=menu.reduce((sum,[n,p])=>sum+p*(cart[n]||0),0);
  return (
    <section className="narrow">
      <h1>Order online</h1>
      {menu.map(([n,p])=>(
        <div className="row" key={n}>
          <span>{n}, ${p.toFixed(2)}</span>
          <span>
            <button aria-label={'Remove '+n} onClick={()=>change(n,-1)}>−</button> {cart[n]||0} <button aria-label={'Add '+n} onClick={()=>change(n,1)}>+</button>
          </span>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <button className="btn" disabled={!total} onClick={()=>{setDone(true);setCart({});}}>Place order</button>
      {done&&<p role="status">Demo order received. Nothing was charged or sent.</p>}
    </section>
  );
}

export function Login(){
  const [done,setDone]=useState(false);
  return (
    <section>
      <form onSubmit={e=>{e.preventDefault();setDone(true);e.target.reset();}}>
        <h1>Login</h1>
        <p>Demo only. Do not enter a real password.</p>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" required autoComplete="email"/>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" required minLength="8"/>
        <button className="btn">Log in</button>
        {done&&<p role="status">Form accepted. Real accounts need a server.</p>}
      </form>
    </section>
  );
}