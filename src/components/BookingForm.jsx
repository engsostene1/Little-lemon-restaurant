import {useState} from 'react';
import {today,validate} from '../booking';
export default function BookingForm({times,dispatch,submitForm}){
  const [form,setForm]=useState({date:today(),time:'',guests:'1',occasion:''});
  const [touched,setTouched]=useState({});
  const errors=validate(form,times);
  const change=e=>{const {id,value}=e.target;
    setForm({...form,[id]:value,...(id==='date'&&{time:''})});
    if(id==='date') dispatch({date:value});};
  // Shared props connect each control to state and to its error message.
  const field=id=>({id,value:form[id],onChange:change,required:true,
    onBlur:()=>setTouched({...touched,[id]:true}),
    'aria-invalid':Boolean(touched[id]&&errors[id]),'aria-describedby':id+'-error'});
  const error=id=><span className="error" id={id+'-error'} aria-live="polite">{touched[id]&&errors[id]}</span>;
  return <form onSubmit={e=>{e.preventDefault(); if(!Object.keys(errors).length) submitForm(form);}}>
    <h1>Book now</h1>
    <label htmlFor="date">Choose date</label><input type="date" min={today()} {...field('date')}/>{error('date')}
    <label htmlFor="time">Choose time</label><select {...field('time')}><option value="">Select a time</option>{times.map(t=><option key={t}>{t}</option>)}</select>{error('time')}
    <label htmlFor="guests">Number of guests</label><input type="number" min="1" max="10" {...field('guests')}/>{error('guests')}
    <label htmlFor="occasion">Occasion</label><select {...field('occasion')}><option value="">Select occasion</option><option>Birthday</option><option>Engagement</option><option>Anniversary</option></select>{error('occasion')}
    {/* aria-label value is required by the course brief */}
    <button className="btn" aria-label="On Click" disabled={Object.keys(errors).length>0}>Make your reservation</button>
  </form>;
}
