import "./Navbar.css";
import { Link } from "react-router-dom";
import AnchorLink from "react-anchor-link-smooth-scroll";

function Navbar() {
     return (
        <div className="navbar-container"> 
            <div className="logo">
                <p className="first">SOUMYA</p>
                <p className="surname">NAGARKAR</p>
            </div>
        
            <div className="navbar"> 
                <ul>
                    <li><AnchorLink className="anchor-link" offset={50} href="#a">About Me</AnchorLink></li>        
                    <li><AnchorLink className="anchor-link" offset={50} href="#s">Skills</AnchorLink></li>
                    <li><AnchorLink className="anchor-link" offset={50} href="#p">Projects</AnchorLink></li>
                    <li><AnchorLink className="anchor-link" offset={50} href="#c">Get in Touch</AnchorLink></li> 
                </ul>            
            
            </div>
        </div>
    );
}

export default Navbar;
