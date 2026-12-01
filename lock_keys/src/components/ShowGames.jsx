import React, {useState, useEffect} from 'react'
import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function ShowGames() {
const {createCard, addToCart} = useSteamAPI()

    return (
        <>
        <div id='show_games'>
        {createCard()}
        </div>
        </>
    )
}