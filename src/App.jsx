import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Carousel from './components/Carousel.jsx'
import Catalog from './components/Catalog.jsx'
import WhyUs from './components/WhyUs.jsx'
import MisionVision from './components/MisionVision.jsx'
import Alerta from './components/Alerta.jsx'
import HowToOrder from './components/HowToOrder.jsx'
import QuoteForm from './components/QuoteForm.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Contadores from './components/Contadores.jsx'
import Testimonios from './components/Testimonios.jsx'
import Preguntas from './components/Preguntas.jsx'
import Asistente from './components/Asistente.jsx'
import Animaciones from './components/Animaciones.jsx'
import Destacados, { Ficha } from './components/Destacados.jsx'

// App junta todas las secciones en el orden en que se ven en la página
export default function App() {
  // Productos que el cliente marca en el catálogo; el formulario los recibe
  const [sel, setSel] = useState([])
  return (
    <>
      <Alerta />
      <Navbar />
      <Hero />
      <Carousel />
      <Contadores />
      <Destacados />
      <Catalog sel={sel} setSel={setSel} />
      <MisionVision />
      <WhyUs />
      <HowToOrder />
      <Testimonios />
      <Preguntas />
      <QuoteForm sel={sel} setSel={setSel} />
      <Contact />
      <Footer />
      <Ficha sel={sel} setSel={setSel} />
      <Asistente />
      <Animaciones />
    </>
  )
}
