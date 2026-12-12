import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

export default function useCart() {
    const copiaCart = JSON.parse(localStorage.getItem('cart')) || []
    const totalPrice = copiaCart.reduce((sum, item) => sum + item.preco, 0)
    
    const nav = useNavigate()
    const goToCart = () => {
        nav('/cart')
    }
    const createCart = () => {
  const carts = []
  for(let i = copiaCart.length - 1; i >= 0; i--){
    // if(isInsideGenre && isInsidePrice) {
        carts.push(
          <div key={copiaCart[i].id} id={copiaCart[i].id}>
    <h3>{copiaCart[i].nome}</h3>
    <p>{copiaCart[i].preco.toFixed(2)}</p>
    <img src={`https://steamcdn-a.akamaihd.net/steam/apps/${copiaCart[i].id}/header.jpg`} alt={`banner of the game ${copiaCart[i].nome}`} />
    
    {/* <p>{stringPrice}</p>
    <p>{stringGenre}</p> */}
    </div>
    )
// }

  }
  return carts
}

    const completePurchase = () => {
        copiaCart = []
        createCart()
        return
    }
return {goToCart, createCart, totalPrice, completePurchase}
}