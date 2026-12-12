import { useState, useEffect } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'
import OptionUser from './components/OptionUser.jsx';
import ShowCart from './components/ShowCart.jsx';
import { BrowserRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';
import PageCart from './pages/PageCart.jsx';
import PageMain from './pages/PageMain.jsx'
import PageAdmin from './pages/PageAdmin.jsx'

function App() {
  const [count, setCount] = useState(0);
  const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
  
  
  const [loading, setLoading] = useState(false);

  // https://steamcdn-a.akamaihd.net/steam/apps/${id}/header.jpg
  
  // useEffect(
  //   () => {
     
  //   }, []
  // );

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/cart" element={<PageCart />} />
      <Route path='/' element={<PageMain />} />
      <Route path='/admin' element={<PageAdmin />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
