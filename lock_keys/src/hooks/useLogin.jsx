import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'
import PageMain from "../pages/PageMain";

export default function useLogin() {
    //As variáveis que recebem o valor dos inputs
    const [loginEmail, setLoginEmail] = useState('')
    const [loginSenha, setLoginSenha] = useState('')

    const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
    const {selectPerfil, setSelectPerfil} = PageMain()
    const resetProfile = () => setSelectPerfil(0)
	let toLog


    function verificarLogin(){
	let emailInputLogin = loginEmail
	let senhaInputLogin = loginSenha
	let usuariosJsLista = JSON.parse(localStorage.getItem('usuariosLS')) || []
	if(logado) {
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
	}
}
	
	if (emailInputLogin == 'adm' && senhaInputLogin == '123') {
			const nav = useNavigate()
			const goToAdmin = () => {
				nav('/admin')
				goToAdmin()
			}
			//futuramente implementação de página ADM
		} else {
		alert('Houve algum erro de digitação ou sua conta não foi cadastrada.')
	}
	setLoginEmail('')
	setLoginSenha('')
}

function resetarUsuario(){
	toLog = {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''}
	setLogado(toLog)
}

return { verificarLogin, loginEmail, setLoginEmail, loginSenha, setLoginSenha, resetarUsuario }
}