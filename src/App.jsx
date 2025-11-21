import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import Questions from "./components/Questions"
import Demo from "./components/Demo"
import Footer from "./components/Footer"
const App = () => {
  return (
    <div className="min-h-screen bg-black overflow-hidden text-white">
      <Navbar/>
      <Hero/>
      <Features/>
      <Pricing/>
      <Testimonials/>
      <Questions/>
      <Demo/>
      <Footer/>
    </div>
  )
}

export default App
