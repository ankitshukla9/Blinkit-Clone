import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Service from "./components/service/Service";
import Contact from "./components/contact/Contact";
import Skills from "./components/Skills/MySkill";
import Project from "./components/Project/Project";
import "./responsive.css";

function App() {
  return (
    <>
      <Header />
      <Home />
      <About />
      <Service />
      <Skills />
      <Project />
      <Contact />
    </>
  );
}

export default App;