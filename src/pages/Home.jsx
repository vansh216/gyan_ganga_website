import React from 'react'
import Navbar from '../components/Navbar'
import Main from '../components/main'
import About from '../components/About'
import Footer from '../components/Footer'
import Time from '../components/Time'
import Cardss from '../components/cardss'
import Events from '../components/Events'


const Home = () => {
  return (
    <div className='bg-[#F5F7FA]  text-gray-950'>
      <Navbar />
      <Main />
      <About/>
      <Cardss />
      <Time />
      <Events/>
      <Footer />

    </div>
  )
}

export default Home
