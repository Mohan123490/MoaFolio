import React, { useState } from 'react'
import emailjs from '@emailjs/browser';
import '../styling/Contact.css'
import gmail from '../assets/cnt/gmail.gif'
import phone from '../assets/cnt/phone.gif'
import whatsapp from '../assets/cnt/whatsapp.gif'
import gmailp from '../assets/cnt/gmail.png'
import linkedin from '../assets/cnt/linkedin.png'
import reddit from '../assets/cnt/reddit.png'
import whatsapp2 from '../assets/cnt/whatsapp.png'
import insta from '../assets/cnt/insta.png'
import git from '../assets/cnt/git.png'
import facebook from '../assets/cnt/facebook.png'
import leetcode from '../assets/cnt/leetcode.png'
import '../styling/media.css'





function Contact() {
  const [fn,setfn]=useState("");
  const [sn,setsn]=useState("");
  const [email,setemail]=useState("");
  const [msg,setmsg]=useState("");


  const sendmsg=(e)=>{
    e.preventDefault();
      emailjs.send("service_p55ptyf","template_ig0j6zg",{name:fn+" "+sn,email:email,message:msg},{publicKey:"U8fsDwq7NeS_IMr0B"}).then(()=>{alert("email send succesfully")}).catch(()=>{alert("Error Occured")})
  }
  return (
    <>
     
        <div className='card2'>
          <h1>Lets Get In Touch </h1>
          <h5>Have a project, opportunity, or idea? Feel free to reach out. I’m always open to connecting and discussing interesting opportunities.</h5>
          <div className='crd'>
            <img src={gmail} className='logos' /><p>prasanthmmohanp@gmail.com</p>
          </div>
          <div className='crd'>
            <img src={phone} className='logos'/> <p>+91 - 85240 39449</p>
          </div>
          <div className='crd'>
            <img src={whatsapp} className='logos' /><p>85240 39449</p>
          </div>

        <center><h4>Or Else</h4></center>
         <div className='crd' style={{border:0}}>
          <a  href="https://mail.google.com/mail/?view=cm&fs=1&to=prasanthmmohanp@gmail.com">
               <img 
               src={gmailp} className='logos' />
          </a>
            <a href="https://www.instagram.com/lunarhaze.x"> <img src={insta} className='logos' /></a>
           
            <a href='https://www.reddit.com/user/mohanPrasath_5682_6/'><img src={reddit} className='logos' /></a>
            
            <a href='https://www.linkedin.com/feed/'> <img src={linkedin} className='logos' /></a>
           
            <a href='https://github.com/Mohan123490'>  <img src={git} className='logos' /></a>
          
            <a href="https://wa.me/918524039449"> <img src={whatsapp2} className='logos' /></a>
           
            <a href='https://www.facebook.com/mohanp.prasanth'><img src={facebook} className='logos' /></a>
            
            <a href='https://leetcode.com/u/mohan12__/'>
             <img src={leetcode} className='logos' />
             </a>
            

          </div>
        </div>
        
      <div className='card2'>
        <h2>Contact Me :</h2>
        <br></br>
        <form>
            <span>           
            <label > First Name : <br></br> <input name="fname" id="fname" onChange={(e)=>setfn(e.target.value)}/></label>

             <label>Second Name : <br></br><input name="sname" id="sname" onChange={(e)=>setsn(e.target.value)} /></label>
            </span>
<br></br>


          
<br></br>
           <label>Email  :<br></br><input name="email" id="email" onChange={(e)=>setemail(e.target.value)} /></label>
           <br></br>
<br></br>
           <label>Message :<br></br><textarea type='' name="message" id="message" onChange={(e)=>setmsg(e.target.value)}/></label>
           <br>
           </br>

          <button className='btn2' onClick={sendmsg}>
            Send Message
            
              </button>
         
        </form>
  

      </div>
    

    
    </>
  )
}

export default Contact;