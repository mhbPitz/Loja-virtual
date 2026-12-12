import { useNavigate } from 'react-router-dom'
import useCart from '../hooks/useCart'


export default function PageCart() {
    const {createCart, totalPrice, completePurchase} = useCart()
    const nav = useNavigate()
    return (
        <>
        <div className="cart_wrapper">
  <button className="close-btn" onClick={() => { nav("/") }}>X</button>
  
  <div className="show_games cart_page">
    {createCart()}
    <div className="cart_summary">
      <p className="total_price">Total: {totalPrice.toFixed(2)}</p>
      <button type="button" className="checkout_btn" onClick={() => { completePurchase() }}>
        Realizar compra
      </button>
    </div>
  </div>
</div>

        </>
    )
}