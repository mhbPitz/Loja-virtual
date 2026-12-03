import React, { useState, useEffect } from "react";

export default function useRegister() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [repeatedPassword, setRepeatedPassword] = useState('');

	useEffect(() => {
		
	}, [])
    
	
		function gravarCadastro(){
			let nomeJs = document.getElementById('nomeHtmlCadastro').value.replace(/\s+/g, ' ').trim().toLowerCase()
			let nomeJsTemporario = nomeJs.split(' ')
			let nomeJsTemporario2 = []
			for(let i = 0; i < nomeJsTemporario.length; i++){
					nomeJsTemporario[i] = nomeJsTemporario[i].charAt(0).toUpperCase() + nomeJsTemporario[i].slice(1)
					nomeJsTemporario2.push(nomeJsTemporario[i])
			}
			nomeJs = nomeJsTemporario2.join(' ')
			if(nomeJs.length < 50 && nomeJs.length > 10
				&& !/[^a-zA-ZçÇÁáã\s]+/g.test(nomeJs)){

				} else {
					alert('Ocorreu um erro de digitação no seu nome.')
					setName('')
					return
				}

			//Email
			emailJs = document.getElementById('emailHtmlCadastro').value.toLowerCase()
			if(emailJs.length > 10
				&& emailJs.endsWith('@gmail.com')
				&& !/[^a-zA-Z0-9@#$%!_.=+-]+/g.test(emailJs)) {

				} else {
					alert('Ocorreu um erro de digitação no seu email.')
					document.getElementById('emailHtmlCadastro').value = ''
					return
				}

			//Telefone
			telefoneJs = document.getElementById('telefoneHtmlCadastro').value.replaceAll(/[\s()-]+/g, "")
			if(telefoneJs.length == 11
				&& !/[^0-9]+/g.test(telefoneJs)){
					
				} else {
					alert('Ocorreu um erro de digitação no seu telefone.')
					document.getElementById('telefoneHtmlCadastro').value = ''
					return
				}

				//Senha
			senhaJs = document.getElementById('senhaHtmlCadastro').value
			if(senhaJs.length >= 11){

				} else {
					alert('Ocorreu um erro de digitação na sua senha.')
					document.getElementById('senhaHtmlCadastro').value = ''
					return
				}

				//Senha repetida
				senhaRepetidaJs = document.getElementById('senhaRepetidaHtmlCadastro').value
				if(senhaJs == senhaRepetidaJs){

				} else {
					alert('As senhas não coincidem.')
					document.getElementById('senhaRepetidaHtmlCadastro').value = ''
					return
				}

			let conjuntoInformacoes = {
				nome: nomeJs,
				email: emailJs,
				telefone: telefoneJs,
				senha: senhaJs
			}
			

			usuariosJsLista = JSON.parse(localStorage.getItem('usuariosLS')) || []

			usuariosJsLista.push(conjuntoInformacoes)
			localStorage.setItem('usuariosLS', JSON.stringify(usuariosJsLista))
			let nomeTemporario = nomeJs
			limpaCadastro()
			alert(`Bem vindo ${nomeTemporario}!`)
		}
		function limpaCadastro(){
			document.getElementById('nomeHtmlCadastro').value = ''
			document.getElementById('emailHtmlCadastro').value = ''
			document.getElementById('telefoneHtmlCadastro').value = ''
			document.getElementById('senhaHtmlCadastro').value = ''
			document.getElementById('senhaRepetidaHtmlCadastro').value = ''
		}
        return {name, setName, email, setEmail, phone, setPhone, password, setPassword, repeatedPassword, setRepeatedPassword}
}