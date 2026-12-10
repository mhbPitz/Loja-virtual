import React, { useState, useEffect } from "react";
import useGenre from '../hooks/useGenre.jsx'
import useSteamAPI from "../hooks/useSteamAPI.jsx";

export default function SelectGenre({stringGenre, setStringGenre}) {
 
  // const [stringGenre, setStringGenre] = useState('')

  const funcao = (e) => {setStringGenre(e.target.value)}
    return (
        <>
        <select name="" id="" value={stringGenre} onChange={(e) => {setStringGenre(e.target.value)}}>
          <option value="Filtrar Gênero">Filtrar Gênero</option>
          <option value="Sobrevivência">Sobrevivência</option>
          <option value="Rogue Like">Rogue Like</option>
          <option value="RPG">RPG</option>
          <option value="FPS">FPS</option>
          <option value="Construção">Construção</option>
        </select>
        
        </>
    )
}