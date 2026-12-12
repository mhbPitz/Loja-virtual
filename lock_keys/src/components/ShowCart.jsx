import useCart from '../hooks/useCart'

export default function ShowCart() {
const { goToCart } = useCart()
    return (
        <>
        <button type='button' onClick={goToCart} id='button_cart'>Carrinho</button>
        </>
    )
}