import React, {useState, useEffect} from 'react'
import SelectGenre from '../components/SelectGenre';

export default function useSteamAPI( {arrayJogos, setArrayJogos, stringGenre, stringPrice } ) {
  const copiaArrayJogos = JSON.parse(localStorage.getItem('arrayJogosLC'))
  const copiaCart = JSON.parse(localStorage.getItem('cart'))
  

const addToCart = (game) => {
const alreadyIncluded = copiaCart.some((item) => item.id === game.id);
if(!alreadyIncluded) {
  const updatedCart = [...copiaCart, game]
  setCart(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart))
} else {
  return (alert(`O jogo já foi adicionado ao carrinho`))
}
}

const createCard = () => {
  const cards = []
  for(let i = copiaArrayJogos.length - 1; i >= 0; i--){
    // if(isInsideGenre && isInsidePrice) {
        cards.push(
          <div key={copiaArrayJogos[i].id} id={copiaArrayJogos[i].id}>
    <h3>{copiaArrayJogos[i].nome}</h3>
    <p>{copiaArrayJogos[i].preco.toFixed(2)}</p>
    <img src={`https://steamcdn-a.akamaihd.net/steam/apps/${copiaArrayJogos[i].id}/header.jpg`} alt={`banner of the game ${copiaArrayJogos[i].nome}`} />
    <button type='button' onClick={() => addToCart(copiaArrayJogos[i])}>Adicionar ao carrinho</button>
    {/* <p>{stringPrice}</p>
    <p>{stringGenre}</p> */}
    </div>
    )
// }

  }
  return cards
}



return {createCard, addToCart}
}