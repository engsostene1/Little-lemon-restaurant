import {useReducer,useState} from 'react';
import {Routes,Route,useNavigate} from 'react-router-dom';
import Home from './Home';
import BookingForm from './BookingForm';
import {initializeTimes,updateTimes} from '../booking';
import {submitAPI} from '../api';
export default function Main(){
  const [times,dispatch]=useReducer(updateTimes,undefined,initializeTimes);
  const [failed,setFailed]=useState(false);
  const navigate=useNavigate();
  const submitForm=data=>{ if(submitAPI(data)) navigate('/confirmed',{state:data}); else setFailed(true); };
  return <main>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/booking" element={<section><BookingForm times={times} dispatch={dispatch} submitForm={submitForm}/>
        {failed&&<p role="alert">We couldn’t save your booking. Please try again.</p>}</section>}/>
      <Route path="/confirmed" element={<section><h1>Booking confirmed</h1><p>We look forward to seeing you.</p></section>}/>
      <Route path="*" element={<section><h1>Page not available yet</h1><p>Use the menu to continue.</p></section>}/>
    </Routes>
  </main>;
}
