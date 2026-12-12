import React, {useState, useEffect} from 'react'
import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function OptionUser( { arrayJogos, setArrayJogos, stringGenre, stringPrice } ) {
const {createCard, addToCart} = useSteamAPI(arrayJogos, setArrayJogos, stringPrice, stringGenre)
    return (
        <>
        <div id='show_games'>
            {createCard()}
        </div>
        </>
    )
}