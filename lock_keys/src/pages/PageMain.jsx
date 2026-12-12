import React, { useState, useEffect } from 'react'
import ShowCart from '../components/ShowCart.jsx';
import OptionUser from '../components/OptionUser.jsx';
import SelectProfile from '../components/SelectProfile.jsx'
import SelectGenre from '../components/SelectGenre.jsx';
import SelectPrice from '../components/SelectPrice.jsx';
import InputSearch from '../components/InputSearch.jsx';
import OptionLogin from '../components/OptionLogin.jsx';
import OptionRegister from '../components/OptionRegister.jsx';
import usePrice from '../hooks/usePrice.jsx'
import safeParse from '../hooks/useSafeParse.jsx';


export default function PageMain() {
    const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
    const [selectPerfil, setSelectPerfil] = useState(0)
    // const { selectGenre, setSelectGenre, stringGenre, setStringGenre } = useGenre()
    const { selectPrice, setSelectPrice, stringPrice, setStringPrice } = usePrice()
    const [stringGenre, setStringGenre] = useState("Filtrar Gênero");
const [arrayJogos, setArrayJogos] = useState(() => {
  const listaInicial = JSON.parse(localStorage.getItem('arrayJogosLC')) || [
    { id: 108600, nome: "Project Zomboid", tipo: "Sobrevivência", preco: 60.00, quantidade: 3 },
    { id: 264710, nome: "Subnautica", tipo: "Sobrevivência", preco: 89.00, quantidade: 1 },
    { id: 1326470, nome: "Sons of the Forest", tipo: "Sobrevivência", preco: 89.00, quantidade: 2 },
    { id: 322330, nome: "Don't Starve Together", tipo: "Sobrevivência", preco: 28.00, quantidade: 4 },
    { id: 221100, nome: "DayZ", tipo: "Sobrevivência", preco: 150.00, quantidade: 1 },
    { id: 2399830, nome: "ARK: Survival Ascended", tipo: "Sobrevivência", preco: 220.00, quantidade: 1 },
    { id: 1145360, nome: "Hades", tipo: "Rogue Like", preco: 74.00, quantidade: 1 },
    { id: 250900, nome: "The Binding of Isaac: Rebirth", tipo: "Rogue Like", preco: 50.00, quantidade: 1 },
    { id: 588650, nome: "Dead Cells", tipo: "Rogue Like", preco: 47.00, quantidade: 2 },
    { id: 646570, nome: "Slay the Spire", tipo: "Rogue Like", preco: 47.00, quantidade: 1 },
    { id: 632360, nome: "Risk of Rain 2", tipo: "Rogue Like", preco: 60.00, quantidade: 1 },
    { id: 311690, nome: "Enter the Gungeon", tipo: "Rogue Like", preco: 47.00, quantidade: 3 },
    { id: 1086940, nome: "Baldur's Gate 3", tipo: "RPG", preco: 200.00, quantidade: 1 },
    { id: 292030, nome: "The Witcher 3: Wild Hunt", tipo: "RPG", preco: 130.00, quantidade: 1 },
    { id: 1245620, nome: "Elden Ring", tipo: "RPG", preco: 230.00, quantidade: 1 },
    { id: 1091500, nome: "Cyberpunk 2077", tipo: "RPG", preco: 200.00, quantidade: 2 },
    { id: 489830, nome: "The Elder Scrolls V: Skyrim", tipo: "RPG", preco: 149.00, quantidade: 1 },
    { id: 1687950, nome: "Persona 5 Royal", tipo: "RPG", preco: 250.00, quantidade: 1 },
    { id: 730, nome: "Counter-Strike 2 (VIP)", tipo: "FPS", preco: 32.00, quantidade: 5 },
    { id: 440, nome: "Team Fortress 2 (GunMaster package)", tipo: "FPS", preco: 24.00, quantidade: 1 },
    { id: 2357570, nome: "Overwatch 2 Ultimate Edition", tipo: "FPS", preco: 47.00, quantidade: 1 },
    { id: 359550, nome: "Tom Clancy's Rainbow Six Siege", tipo: "FPS", preco: 60.00, quantidade: 2 },
    { id: 782330, nome: "DOOM Eternal", tipo: "FPS", preco: 149.00, quantidade: 1 },
    { id: 1517290, nome: "Battlefield 2042", tipo: "FPS", preco: 250.00, quantidade: 1 },
    { id: 526870, nome: "Satisfactory", tipo: "Construção", preco: 105.00, quantidade: 2 },
    { id: 105600, nome: "Terraria", tipo: "Construção", preco: 33.00, quantidade: 4 },
    { id: 255710, nome: "Cities: Skylines", tipo: "Construção", preco: 150.00, quantidade: 1 },
    { id: 252490, nome: "Rust", tipo: "Construção", preco: 105.00, quantidade: 3 },
    { id: 427520, nome: "Factorio", tipo: "Construção", preco: 100.00, quantidade: 1 },
    { id: 892970, nome: "Valheim", tipo: "Construção", preco: 40.00, quantidade: 5 }
  ];

  localStorage.setItem('arrayJogosLC', JSON.stringify(listaInicial));
  return listaInicial;
});
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

    useEffect(() => {localStorage.setItem('arrayJogosLC', JSON.stringify(arrayJogos))}, [arrayJogos])

    console.log('Gênero', stringGenre)
    return (
        <>
        <header>
      {/* TITULO */}
      <h1>Lock Keys</h1>


      {/* GERENCIAR PERFIL DO USUÁRIO */}
      <SelectProfile selectPerfil={selectPerfil} setSelectPerfil={setSelectPerfil} />

      <nav>
        {/* FILTRAR O GÊNERO DOS JOGOS */}
        {/* <SelectGenre stringGenre={stringGenre} setStringGenre={setStringGenre} /> */}

        {/* FILTRAR O PREÇO DOS JOGOS */}
        {/* <SelectPrice /> */}

        {/* BARRA DE PESQUISA */}
        <InputSearch />
        
        {/* BOTÃO DE CARRINHO */}
        <ShowCart />
      </nav>

    </header>
    
    <section>
      {
        
      selectPerfil == 1 ? (
        <OptionRegister setSelectPerfil={setSelectPerfil} selectPerfil={selectPerfil} />
      ) : selectPerfil == 2 ? (
       <OptionLogin
    setSelectPerfil={setSelectPerfil}
    selectPerfil={selectPerfil}
    logado={logado}
    setLogado={setLogado}
/>
      )
       : (
        <OptionUser arrayJogos={arrayJogos} setArrayJogos={setArrayJogos} stringGenre={stringGenre} stringPrice={stringPrice} />
        
        
      )
      
    }

    </section>
    <aside>

    </aside>
    <footer>

    </footer>
        </>
    )
}