import { useState } from 'react'
import {useId } from 'react'
import {useRef} from 'react'
import Header from "./components/Layout/Header";
import Home from "./components/Sections/Home";
import './App.css'
import AboutMe from './components/Sections/AboutMe';
import AboutMeText from './components/Sections/AboutMeText'
import Hobby from './components/Sections/Hobby'
import Skills from './components/Sections/skills';
import Resume from './components/Sections/resume';
import Contact from './components/Sections/contact';
function App() {
  return (
    <>
      <Header />  
      <Home />
      <AboutMe />
      <AboutMeText />
      <Hobby />
      <Skills />
      <Resume />
      <Contact />
    </>
  );
}

export default App;
