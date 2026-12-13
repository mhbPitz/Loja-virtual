import { useNavigate } from 'react-router-dom'
export default function useSteamAPI(
  // { arrayJogos, setArrayJogosFiltrado, stringGenre, stringPrice}
   ) {

  const copiaArrayJogosFiltrado = JSON.parse(localStorage.getItem('arrayJogosFiltradoLC'))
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
  for(let i = copiaArrayJogosFiltrado.length - 1; i >= 0; i--){
    // if(isInsideGenre && isInsidePrice) {
        cards.push(
          <div key={copiaArrayJogosFiltrado[i].id} id={copiaArrayJogosFiltrado[i].id}>
    <h3>{copiaArrayJogosFiltrado[i].nome}</h3>
    <p>{copiaArrayJogosFiltrado[i].preco.toFixed(2)}</p>
    <img src={`https://steamcdn-a.akamaihd.net/steam/apps/${copiaArrayJogosFiltrado[i].id}/header.jpg`} alt={`banner of the game ${copiaArrayJogosFiltrado[i].nome}`} />
    <button type='button' onClick={() => addToCart(copiaArrayJogosFiltrado[i])}>Adicionar ao carrinho</button>
    </div>
    )
// }

  }
  return cards
}



return {createCard}
}