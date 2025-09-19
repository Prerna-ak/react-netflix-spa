import React from 'react'
import {Route, Routes} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Details from './pages/Details';
import Bollywood from './pages/Bollywood';
import Hollywood from './pages/Hollywood';
import Trending from './pages/Trending'

function App() {
  return (
   <>
  
   <Navbar />

    
    <Routes>
      
      <Route path='/' element={<Home />} />
      <Route path='/details/:slug' element={<Details />} />
       <Route path='/bollywood' element={<Bollywood />}  />
        <Route path='/hollywood' element={<Hollywood />}  />
         <Route path='/trending' element={<Trending />}  />
    </Routes>
     </>
  )
}

export default App
