import "./Home.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

function Home() {
    return (
        <div className="home-container" id="a" >
            <div className="home-content">
                <img 
                    src="./myPhoto.jpeg" 
                    alt="Photo" 
                    className="home-image" 
                />
                <div className="home-text">
                    <p className="title">Hello!</p>
                    <p className="line1">I'm Soumya Nagarkar, Transforming Visions into Functional Creations.</p>
                    <p className="line2">
                        An enthusiastic second-year IT engineering student with a passion for 
                        coding and technology. With my proficiency in Python, Java, and C, I have a 
                        deep understanding of data structures and algorithms, and have worked on 
                        web development and Java projects.
                    </p>
                    <p className="line3">
                        I am in search of an internship that allows me to apply my skills, 
                        learn from industry professionals, and contribute to real-world projects.
                    </p>
                </div>
                    
            </div>
            <div className="icon-container">
            <a href="mailto:soumyanagarkar29.com" >
                    <FaEnvelope />
                </a>
                <a href="www.linkedin.com/in/soumya-nagarkar-9a1451345" target="_blank" >
                    <FaLinkedin />
                </a>
                <a href="https://github.com" target="_blank" >
                    <FaGithub />
                </a>
                <a href="https://wa.me/9773249942" target="_blank" >
                    <FaWhatsapp />
                </a>
            </div>      
           
        </div>       
    );
}

export default Home;

