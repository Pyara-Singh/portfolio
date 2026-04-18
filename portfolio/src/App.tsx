import Header from "./components/Layout/Header";
import Home from "./components/Sections/home";
import './App.css'
import AboutMe from './components/Sections/AboutMe';
import AboutMeText from './components/Sections/AboutMeText';
import Hobby from './components/Sections/Hobby';
import Skills from './components/Sections/skills';
import Resume from './components/Sections/resume';
import Contact from './components/Sections/contact';
import SkillsBars from './components/Sections/SkillsBars';
import DeveloperCard from './components/Sections/DeveloperCard';
import DeveloperCardsSection from './components/Sections/DeveloperCardsSection';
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
      <DeveloperCardsSection/>
    </>
  );
}

export default App;
