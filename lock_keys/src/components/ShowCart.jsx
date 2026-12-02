import React, {useState, useEffect} from 'react'
import useCart from '../hooks/useCart'

export default function ShowCart() {
const { goToCart } = useCart()
    return (
        <>
        <button type='button' onClick={goToCart}>Carrinho</button>
        </>
    )
}