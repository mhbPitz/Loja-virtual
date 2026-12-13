// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
// import axios from 'axios'
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import PageCart from './pages/PageCart.jsx';
import PageMain from './pages/PageMain.jsx'
import PageAdmin from './pages/PageAdmin.jsx'

function App() {
  // const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
  // const [loading, setLoading] = useState(false);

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
