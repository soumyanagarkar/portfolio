import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Link} from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from "./Components/Home";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Contacts from "./Components/Contacts"

function App() {
  return (
    <div>
      <div className="hero-section">
        <Navbar />
        <section id="a">
          <Home />
        </section>
      </div>

      <section id="s">
        <Skills />
      </section>

      <section id="p">
        <Projects />
      </section>

      <section id="c">
        <Contacts />
      </section>

    </div>
  );
}

export default App;





