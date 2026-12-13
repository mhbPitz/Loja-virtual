export default function InputSearch( { searchGame, setSearchGame } ) {
    return (
        <>
        <input type="search" value={searchGame} onChange={(e)=> {setSearchGame(e.target.value); localStorage.setItem('searchInput', JSON.stringify(e.target.value))}} placeholder="Pesquise um jogo"></input>
        </>
    )
}