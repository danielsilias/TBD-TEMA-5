import { useEffect, useState } from 'react'
import './App.css'
import Footer from './components/Footer/Footer.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import Hero from './components/Hero/Hero.jsx'
import NavBar from './components/Navbar/NavBar.jsx'

function App() {
  const [data, setData] = useState([])
  const [showGallery, setShowGallery] = useState(true)
   
  useEffect(() => {
    fetch('http://localhost:3000/users') // ← tu endpoint NestJS
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err))
  }, [])
  
  return (
    <>
      <NavBar showGallery={showGallery} onToggleGallery={() => setShowGallery(v => !v)} />
      <Hero></Hero>
      {showGallery && <Gallery></Gallery>}
      <Footer></Footer>
    </>
  )
}

export default App
