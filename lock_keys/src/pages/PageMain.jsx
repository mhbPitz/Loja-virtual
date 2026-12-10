import React, { useState, useEffect } from 'react'
import ShowCart from '../components/ShowCart.jsx';
// import ShowGames from '../components/ShowGames.jsx';
import SelectProfile from '../components/SelectProfile.jsx'
import SelectGenre from '../components/SelectGenre.jsx';
import SelectPrice from '../components/SelectPrice.jsx';
import InputSearch from '../components/InputSearch.jsx';
import OptionUser from '../components/OptionUser.jsx';
import OptionLogin from '../components/OptionLogin.jsx';
import OptionRegister from '../components/OptionRegister.jsx';
import useProfile from '../hooks/useProfile.jsx'
import useGenre from '../hooks/useGenre.jsx'
import usePrice from '../hooks/usePrice.jsx'

export default function PageMain() {
    const { selectPerfil, setSelectPerfil, logado, setLogado } = useProfile()
    // const { selectGenre, setSelectGenre, stringGenre, setStringGenre } = useGenre()
    const { selectPrice, setSelectPrice, stringPrice, setStringPrice } = usePrice()
    const [stringGenre, setStringGenre] = useState("Filtrar Gênero");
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
        <SelectGenre stringGenre={stringGenre} setStringGenre={setStringGenre} />

        {/* FILTRAR O PREÇO DOS JOGOS */}
        <SelectPrice />

        {/* BARRA DE PESQUISA */}
        <InputSearch />
        
        {/* BOTÃO DE CARRINHO */}
        <ShowCart />
      </nav>

    </header>
    
    <section>
      {selectPerfil == 1 ? (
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
        <OptionUser stringGenre={stringGenre} stringPrice={stringPrice} />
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