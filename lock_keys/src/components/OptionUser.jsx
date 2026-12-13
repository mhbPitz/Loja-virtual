import useSteamAPI from '../hooks/useSteamAPI.jsx'

export default function OptionUser( { arrayJogosFiltrado, setArrayJogosFiltrado, 
    // stringGenre, stringPrice 
} ) {
const {createCard} = useSteamAPI(arrayJogosFiltrado, setArrayJogosFiltrado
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