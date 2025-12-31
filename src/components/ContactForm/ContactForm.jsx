import Button from '../Button/Button'
import styles from './ContactForm.module.css'
import { MdMessage } from "react-icons/md"
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { useState } from 'react';



const ContactForm = () => {

  const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
  const onViaCall = () =>{
    console.log("I am From Call")
  }

  const onSubmit = (event) =>{
    event.preventDefault()
    setName(event.target[0].value)
    setEmail(event.target[1].value)
    setMessage(event.target[2].value)
    
  }
    
  return (
    <section className={styles.container}>
        <div className={styles.contactForm}>
          <div className={styles.top_btn}>
            <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px"/>}/>
            <Button 
            onClick={onViaCall}
            text="VIA CALL" icon={<IoIosCall fontSize="24px"/>}/>
          </div>

            <Button isOutline={true} text="VIA EMAIL FORM" icon={<MdEmail fontSize="24px"/>}/>

            <form onSubmit={onSubmit}>
              <div className={styles.form_control}>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" />
              </div>

              <div className={styles.form_control}>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" />
              </div>

              <div className={styles.form_control}>
                <label htmlFor="msg">Message</label>
                <textarea type="text" name="msg" rows={8} />
              </div>
              <div
                style={{display: "flex",
                        justifyContent: "end"
                }}>
                  <Button text="SUBMIT"/>
              </div>
              
              <div>
                {name+ " "+ email+ " "+ message+ " "}
              </div>

              
            </form>
        </div>
        <div className={styles.contactImage}>
          <img src="mainpic.png" alt="mainpic" />
        </div>
    </section>
  )
}

export default ContactForm