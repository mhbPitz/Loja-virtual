import useState from 'react'
import PageMain from '../pages/PageMain'

export default function ButtonToBack({setSelectPerfil}) {
    return(
        <>
        <button type="button" id="buttonHtmlLoginVoltar" onClick={() => setSelectPerfil(0)}>X</button>
        </>
    )
}