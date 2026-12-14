import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import "./App.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import SelectedWork from "./components/SelectedWork";
import MoreWork from "./components/MoreWork";
import About from "./components/About";
import Experience from "./components/Experience";
import Stack from "./components/Stack";
import Contact from "./components/Contact";

function App() {
  return (
    // LazyMotion + `m` keeps only the animation features the page uses (no
    // layout/drag), and `strict` fails loudly if a full `motion.*` component
    // sneaks in and pulls the whole bundle back. reducedMotion="user" turns
    // transforms off for visitors who ask the OS for less motion.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <SelectedWork />
          <MoreWork />
          <About />
          <Experience />
          <Stack />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
