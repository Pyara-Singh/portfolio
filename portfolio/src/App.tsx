import { useState } from 'react'
import {useId } from 'react'
import {useRef} from 'react'
import Header from "./components/Layout/Header";
import Home from "./components/Sections/Home";
import './App.css'
import AboutMe from './components/Sections/AboutMe';
import AboutMeText from './components/Sections/AboutMeText'
import Hobby from './components/Sections/Hobby'
import Skills from './components/Sections/Skills';
import Resume from './components/Sections/Resume';
import Contact from './components/Sections/Contact';
import SkillsBars from './components/Sections/SkillsBars';
function App() {
  return (
    <>
      <Header />  
      <Home />
      <AboutMe />
      <AboutMeText />
      <Hobby />
      <Skills />
      <SkillsBars />
      <Resume />
      <Contact />
    </>
  );
}

export default App;
