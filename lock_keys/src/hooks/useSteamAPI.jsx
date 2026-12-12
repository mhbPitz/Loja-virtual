import { useNavigate } from 'react-router-dom'
export default function useSteamAPI(
  // { arrayJogos, setArrayJogos, stringGenre, stringPrice}
   ) {

  const copiaArrayJogos = JSON.parse(localStorage.getItem('arrayJogosLC'))
 const nav = useNavigate()  

const addToCart = (game) => {
const copiaCart = JSON.parse(localStorage.getItem('cart') || '[]')
const alreadyIncluded = copiaCart.some((item) => item.id === game.id);
if(!alreadyIncluded) {
  const updatedCart = [...copiaCart, game]
  localStorage.setItem('cart', JSON.stringify(updatedCart))
} else {
(alert(`O jogo já foi adicionado ao carrinho`))
nav('/')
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
    </div>
    )
// }

  }
  return cards
}



return {createCard}
}