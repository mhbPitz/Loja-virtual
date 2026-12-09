import React, {useState, useEffect} from 'react'
import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function ShowGames( { stringGenre, stringPrice } ) {
const {createCard, addToCart} = useSteamAPI(stringGenre, stringPrice)

    return (
        <>
        <div id='show_games'>
        {createCard()}
        </div>
        </>
    )
}