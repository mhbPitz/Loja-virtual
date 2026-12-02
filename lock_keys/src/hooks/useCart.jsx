import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

export default function useCart() {
const nav = useNavigate()
const goToCart = () => {
    nav('/cart')
}
return {goToCart}
}