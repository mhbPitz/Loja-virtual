import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'
import useProfile from "./useProfile";

export default function useLogin() {
    //As variáveis que recebem o valor dos inputs
    const [loginEmail, setLoginEmail] = useState('')
    const [loginSenha, setLoginSenha] = useState('')

    
    const {selectPerfil, setSelectPerfil, logado, setLogado} = useProfile()
    const resetProfile = () => setSelectPerfil(0)
	let toLog
	const nav = useNavigate()
			const goToAdmin = () => {
				nav('/admin')
			}


    function verificarLogin(){
	let emailInputLogin = loginEmail
	let senhaInputLogin = loginSenha
	let usuariosJsLista = JSON.parse(localStorage.getItem('usuariosLS')) || []
	if(logado.estaLogado) {
		alert(`Você já está logado.`)
		return
	}
	for(let i = 0; i < usuariosJsLista.length; i++){
		if(usuariosJsLista[i].email == emailInputLogin && usuariosJsLista[i].senha == senhaInputLogin){
        toLog = { estaLogado: true, emailUsuario: usuariosJsLista[i].email, nomeUsuario: usuariosJsLista[i].nome, senhaUsuario: usuariosJsLista[i].senha }
		setLogado(toLog)
        localStorage.setItem('logado', JSON.stringify(toLog))
		alert(`Bem vindo ${usuariosJsLista[i].nome}!`)
		resetProfile()
		return
	}
}
	
	if (emailInputLogin == 'adm' && senhaInputLogin == '123') {
				goToAdmin()
			return
			//futuramente implementação de página ADM
		} else {
		alert('Houve algum erro de digitação ou sua conta não foi cadastrada.')
		return
	}
	setLoginEmail('')
	setLoginSenha('')
}

function resetarUsuario(){
	toLog = {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''}
	localStorage.setItem('logado', JSON.stringify(toLog))
	setLogado(toLog)
	return
}

return { verificarLogin, loginEmail, setLoginEmail, loginSenha, setLoginSenha, resetarUsuario }
}