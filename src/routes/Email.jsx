import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export const ContactUs = () => {
  const form = useRef();
  const [enviado,setEnviado] = useState(false);
   
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_fclq2lc', 'template_h9m88iv', form.current, {
        publicKey: 'vAXzznQp_ZqsIiSxk',
        
      })
      .then(
        () => {
          console.log('SUCCESS!');
          setEnviado(true)
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <div>
        {enviado?(
           <div>
            <p>E-mail enviado com sucesso!</p>
           </div>
        ):(
            <div id="containerLogin">
            <form ref={form} onSubmit={sendEmail}>
            <div id='ss'>
      <label>Name</label>
      <input  className="inputLogin" type="text" name="user_name" />
      </div>
      <div id='ss'>
      <label>Email</label>
      <input className="inputLogin" type="email" name="user_email" />
      </div>
      <div id='ss'>
      <label>Message</label>
      <textarea  className="inputLogin"  name="message" />
      </div>
      <input  className="buttonLogin"  type="submit" value="Send" />
    </form>
    </div>
        )
        
    }
    </div>
    
  );
};
export default ContactUs; 
 