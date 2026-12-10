import React, {useState, useEffect} from 'react'
import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function ShowGames( { stringGenre, stringPrice } ) {
const {createCard, addToCart} = useSteamAPI(stringPrice, stringGenre)
    return (
        <>
        {stringGenre == "" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "Filtrar Gênero" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "Sobrevivência" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "Rogue Like" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "RPG" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "FPS" && <div id='show_games'> {createCard()} </div> }
        {stringGenre == "Construção" && <div id='show_games'> {createCard()} </div> }
        
        </>
    )
}