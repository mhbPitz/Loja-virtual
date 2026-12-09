import React, { useState, useEffect } from "react";

export default function useRegister(setSelectPerfil) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [repeatedPassword, setRepeatedPassword] = useState('');
    
	
		function gravarCadastro(){
			//Torna válido o valor de nome
			let nomeJs = name.replace(/\s+/g, ' ').trim().toLowerCase()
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

			//Valida o email para identificação do cliente
			let emailJs = email.trim().toLowerCase()
			if(emailJs.length > 10
				&& emailJs.endsWith('@gmail.com')
				&& !/[^a-zA-Z0-9@#$%!_.=+-]+/g.test(emailJs)) {

				} else {
					alert('Ocorreu um erro de digitação no seu email.')
					setEmail('')
					return
				}

			//Telefone para contato
			let telefoneJs = phone.replaceAll(/[\s()-]+/g, "")
			if(telefoneJs.length == 11
				&& !/[^0-9]+/g.test(telefoneJs)){
					
				} else {
					alert('Ocorreu um erro de digitação no seu telefone.')
					setPhone('')
					return
				}

				//Primeira ocorrência de senha
			let senhaJs = password
			if(senhaJs.length >= 11){

				} else {
					alert('Ocorreu um erro de digitação na sua senha.')
					setPassword('')
					return
				}

				//A repetição da mesma senha no sistema é necessária para a criação da conta, pois garante que o usuário não digite ela errado na criação da conta e não consiga acessar ela depois
				let senhaRepetidaJs = repeatedPassword
				if(senhaJs == senhaRepetidaJs){

				} else {
					alert('As senhas não coincidem.')
					setRepeatedPassword('')
					return
				}

			let conjuntoInformacoes = {
				nome: nomeJs,
				email: emailJs,
				telefone: telefoneJs,
				senha: senhaJs
			}
			
			let usuariosJsLista = JSON.parse(localStorage.getItem('usuariosLS')) || []
			const teste = usuariosJsLista.some(usuariosJsLista => usuariosJsLista.email === conjuntoInformacoes.email)
			if(!teste && usuariosJsLista.email != '') {
				usuariosJsLista.push(conjuntoInformacoes)
				localStorage.setItem('usuariosLS', JSON.stringify(usuariosJsLista))
				nomeJsTemporario = nomeJs
				alert(`Bem vindo ${nomeJs}!`)
				setSelectPerfil(0)
				
			} else {
				alert(`Esse usuário já existe no sistema`)
			}
			limpaCadastro()
		}
		function limpaCadastro(){
			setName('')
			setEmail('')
			setPhone('')
			setPassword('')
			setRepeatedPassword('')
		}
        return {name, setName, email, setEmail, phone, setPhone, password, setPassword, repeatedPassword, setRepeatedPassword, gravarCadastro, limpaCadastro}
}