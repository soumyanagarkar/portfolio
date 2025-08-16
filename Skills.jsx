import "./Skills.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

function Skills() {
    return (
        <div className="container" id="s">
            <div className="content">
                <div className="text">
                    {/* Corrected inline style syntax */}
                    <p className="title2" style={{ marginTop: "60px" }}>Skills</p>

                    <div className="heading" >
                        <p>Frontend</p>
                        <p>Backend</p>
                        <p>Languages</p>
                    </div>
                    <div className="skill">
                        {/* It is recommended to add an 'alt' attribute for accessibility */}
                        <img className="photo" src="skillsfinal.jpeg" alt="Skills image" style={{ marginTop: "-50px" }}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Skills;