import React, { useState, useEffect } from "react";
import useGenre from '../hooks/useGenre.jsx'
import useSteamAPI from "../hooks/useSteamAPI.jsx";

export default function SelectGenre() {
    const { stringGenre, setStringGenre } = useGenre()
    return (
        <>
        <select name="" id="" value={ stringGenre } onChange={(e) => {setStringGenre(e.target.value)}}>
          <option value="0">Filtrar Gênero</option>
          <option value="1">Sobrevivência</option>
          <option value="2">Rogue Like</option>
          <option value="3">RPG</option>
          <option value="4">FPS</option>
          <option value="5">Construção</option>
        </select>
        </>
    )
}