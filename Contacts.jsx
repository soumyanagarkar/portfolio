import "./Contacts.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

function Contacts() {
    return (
        <div id="c">
            <div className="contact">                
                <div className="text">
                    <p className="title">Let's talk</p>
                    <p className="line1">
                        I am currently available to take new projects, so feel free to send me a 
                        message about any project that you want me to work on.
                    </p>                
                </div>
                <div>
                    <form className="contact-form" action="#" method="POST">
                        <label htmlFor="name">Your Name:</label>
                        <input type="text" id="name" name="name" required />

                        <label htmlFor="email">Your Email:</label>
                        <input type="email" id="email" name="email" required />

                        <label htmlFor="message">Write your message here:</label>
                        <textarea id="message" name="message" rows="5" required></textarea>
                        
                        <button class="button">
                            <img src="./button (1).jpeg" alt="Submit" />
                        </button>
 
                    </form>   
                </div>
            </div>
        </div>       
    );
}

export default Contacts;
