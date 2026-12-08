import React, { useState, useEffect } from 'react'

export default function useProfile() {
    const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
    const [selectPerfil, setSelectPerfil] = useState(null)

    return { logado, setLogado, selectPerfil, setSelectPerfil }
}