import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function OptionUser( { arrayJogos, setArrayJogos, 
    // stringGenre, stringPrice 
} ) {
const {createCard} = useSteamAPI(arrayJogos, setArrayJogos
    // , stringPrice, stringGenre
)
    return (
        <>
        <div className='show_games'>
            {createCard()}
        </div>
        </>
    )
}