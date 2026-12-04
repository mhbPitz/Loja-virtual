import React, { useState, useEffect } from "react";
import PageMain from "../pages/PageMain";

export default function useLogin() {
    //As variáveis que recebem o valor dos inputs
    const [loginEmail, setLoginEmail] = useState('')
    const [loginSenha, setLoginSenha] = useState('')

    const [logado, setLogado] = useState(JSON.parse(localStorage.getItem('logado')) || {estaLogado: false, emailUsuario: '', nomeUsuario: '', senhaUsuario: ''})
    const {selectPerfil, setSelectPerfil} = PageMain()
    const resetProfile = () => setSelectPerfil(0)

    function verificarLogin(){
	let emailInputLogin = loginEmail
	let senhaInputLogin = loginSenha
	let usuariosJsLista = JSON.parse(localStorage.getItem('usuariosLS')) || []
	for(let i = 0; i < usuariosJsLista.length; i++){
		if(usuariosJsLista[i].email == emailInputLogin && usuariosJsLista[i].senha == senhaInputLogin){
        let toLog = { estaLogado: true, emailUsuario: usuariosJsLista[i].email, nomeUsuario: usuariosJsLista[i].nome, senhaUsuario: usuariosJsLista[i].senha }
		setLogado(toLog)
        localStorage.setItem('logado', JSON.stringify(toLog))
		alert(`Bem vindo ${usuariosJsLista[i].nome}!`)
		resetProfile()
	}
}
	if(logado) {
		alert(`Olá ${usuariosJsLista[i].nome} bem vindo!`)
	} else if(emailInputLogin != 'adm' && senhaInputLogin != '123'){
		alert('Houve algum erro de digitação ou sua conta não foi cadastrada.')
	}
	if(emailInputLogin == 'adm' && senhaInputLogin == '123') {
		buttonJsAdministrador2()
	}
	document.getElementById('emailHtmlLogin').value = ''
	document.getElementById('senhaLoginInput').value = ''
}
return {verificarLogin}
}