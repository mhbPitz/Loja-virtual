import React, {useState, useEffect} from 'react'
import SelectGenre from '../components/SelectGenre';

export default function useSteamAPI( { stringGenre, stringPrice } ) {

  const [arrayJogos, setArrayJogos] = useState(JSON.parse(localStorage.getItem('arrayJogosLC')) || [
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
]);
const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

const addToCart = (game) => {
const alreadyIncluded = cart.some((item) => item.id === game.id);
if(!alreadyIncluded) {
  const updatedCart = [...cart, game]
  setCart(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart))
} else {
  return (alert(`O jogo já foi adicionado ao carrinho`))
}
}

const createCard = () => {
  const cards = []
  for(let i = arrayJogos.length - 1; i >= 0; i--){
    let numberPrice
    if(stringPrice == 'Até R$100') {numberPrice = 100}
    if(stringPrice == 'Até R$50') {numberPrice = 50}
    if(stringPrice == 'Até R$30') {numberPrice = 30}
    const isInsideGenre = arrayJogos[i].tipo == stringGenre 
    const isInsidePrice = arrayJogos[i].preco <= numberPrice
    const putCards = () => {
      cards.push(
        <div key={arrayJogos[i].id} id={arrayJogos[i].id}>
    <h3>{arrayJogos[i].nome}</h3>
    <p>{arrayJogos[i].preco.toFixed(2)}</p>
    <img src={`https://steamcdn-a.akamaihd.net/steam/apps/${arrayJogos[i].id}/header.jpg`} alt={`banner of the game ${arrayJogos[i].nome}`} />
    <button type='button' onClick={() => addToCart(arrayJogos[i])}>Adicionar ao carrinho</button>
    </div>
    )
    
  }
  if(isInsideGenre && isInsidePrice) {
    putCards()
  } else if (isInsideGenre && stringPrice == 'Filtrar por preço') {
    putCards()
  } else if (isInsidePrice && SelectGenre == 'Filtrar Gênero') {
    putCards()
  } else {
    putCards()
  }
  }
  return cards
}



return {createCard, addToCart}
}