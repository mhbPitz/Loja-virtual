import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function useCart() {
  const [copiaCart, setCopiaCart] = useState(
    () => JSON.parse(localStorage.getItem('cart')) || []
  );

  const totalPrice = copiaCart.reduce((sum, item) => sum + item.preco, 0);

  const nav = useNavigate();
  const goToCart = () => {
    nav('/cart');
  };

  const createCart = () => {
    const carts = [];
    for (let i = copiaCart.length - 1; i >= 0; i--) {
      carts.push(
        <div key={copiaCart[i].id} id={copiaCart[i].id}>
          <h3>{copiaCart[i].nome}</h3>
          <p>{copiaCart[i].preco.toFixed(2)}</p>
          <img
            src={`https://steamcdn-a.akamaihd.net/steam/apps/${copiaCart[i].id}/header.jpg`}
            alt={`banner of the game ${copiaCart[i].nome}`}
          />
        </div>
      );
    }
    return carts;
  };

  const completePurchase = () => {
    if(copiaCart.length > 0){
      setCopiaCart([]);
      localStorage.setItem('cart', JSON.stringify([]));
      alert('Obrigado pela compra, logo iremos clonar seu cartão... :)')
      nav('/')
    } else {
      alert('Por favor, selecione algum produto da loja para prosseguir')
      nav('/')
    }
  };

  return { goToCart, createCart, totalPrice, completePurchase };
}