import React, { useState, useEffect } from "react";
import usePrice from "../hooks/usePrice";
import useSteamAPI from "../hooks/useSteamAPI";


export default function SelectPrice() {
    const { stringPrice, setStringPrice } = usePrice()
    return (
        <>
        <select name="" id="" value={stringPrice} onChange={(e) => setStringPrice(e.target.value)}>
            <option value="0">Filtrar por preço</option>
            <option value="1">Até R$100</option>
            <option value="2">Até R$50</option>
            <option value="3">Até R$30</option>
        </select>
        </>
    )
}