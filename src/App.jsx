import { useState } from 'react'
import './App.css'
import { BrowserRouter , Routes, Route, Link  } from 'react-router-dom';
import Header from './Header/Header.jsx';
import Home from './pages/HomePage/Home.jsx';
import Cariers  from './pages/cariers/Cariers.jsx';




function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
    <BrowserRouter> 
    < Header />
    <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/Cariers' element={<Cariers/>} />
     </Routes>

     
    </BrowserRouter>

 
  

    </>
  )
}

export default App
