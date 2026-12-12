import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useCart from '../hooks/useCart'


export default function PageCart() {
    const {createCart, totalPrice, completePurchase} = useCart()
    const nav = useNavigate()
    return (
        <>
        <button onClick={() => {nav("/")}}>X</button>
            {createCart()}
            <p>Total: {totalPrice.toFixed(2)}</p>
            <button type='button' onClick={() => {completePurchase()}}>Realizar compra</button>

        </>
    )
}