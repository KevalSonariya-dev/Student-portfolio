import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from "./components/Header"
import About from "./components/About"
import Skills from "./components/Skills"
import Footer from "./components/Footer"

function App() {
  const skills = ["Java", "React", "Spring Boot","JavaScript","HTML","CSS"];
  const [count, setCount] = useState(0)

  return (
    <>
    <Header name="Keval Sonariya" />
      <About />

      <Skills skillList={skills} />
       <Footer />
    </>
  )
}

export default App
