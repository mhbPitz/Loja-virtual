import React, { useState, useEffect } from "react";
import usePrice from "../hooks/usePrice";
import useSteamAPI from "../hooks/useSteamAPI";


export default function SelectPrice( {stringGenre} ) {
    const { stringPrice, setStringPrice } = usePrice() 
    return (
        <>
        <select name="" id="" value={stringPrice} onChange={(e) => setStringPrice(Number(e.target.value))}>
            <option value="9999">Filtrar por preço</option>
            <option value="100">Até R$100</option>
            <option value="50">Até R$50</option>
            <option value="30">Até R$30</option>
        </select>
        <p>{stringGenre}</p>
        </>
    )
}