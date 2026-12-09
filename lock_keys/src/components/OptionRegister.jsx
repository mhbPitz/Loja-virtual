import React, { useState, useEffect } from "react";
import useRegister from "../hooks/useRegister";

export default function OptionRegister ( {setSelectPerfil, selectPerfil} ) {
    const {name, setName, email, setEmail, phone, setPhone, password, setPassword, repeatedPassword, setRepeatedPassword, gravarCadastro, limpaCadastro} = useRegister(setSelectPerfil);
    return(
        <>
        <button type="button" id="buttonCadastroVoltar" onClick={() => setSelectPerfil(0)}>X</button>
        <p id="h1TituloCadastro">Cadastro</p>
        <p className="h5Cadastro">Nome</p>
        <input type="text" className="inputCadastro" id="nomeHtmlCadastro" placeholder="João Silva" value={name} onChange={(inputName) => {setName(inputName.target.value)}}></input>
        <p className="h5Cadastro">Email</p>
        <input type="text" className="inputCadastro" id="emailHtmlCadastro" placeholder="exemplo@gmail.com" value={email} onChange={(inputEmail) => {setEmail(inputEmail.target.value)}}></input>
        <p className="h5Cadastro">Telefone</p>
        <input type="text" className="inputCadastro" id="telefoneHtmlCadastro" placeholder="(00) 00000-0000" value={phone} onChange={(inputPhone) => {setPhone(inputPhone.target.value)}}></input>
        <p className="h5Cadastro">Senha</p>
        <input type="password" className="inputCadastro"id="senhaHtmlCadastro" placeholder="Mínimo 11 caracteres" value={password} onChange={(inputPassword) => {setPassword(inputPassword.target.value)}}></input>
        <p className="h5Cadastro">Repetir senha</p>
        <input type="password" className="inputCadastro" id="senhaRepetidaHtmlCadastro" placeholder="Repita a senha" value={repeatedPassword} onChange={(inputRepeatedPassword) => {setRepeatedPassword(inputRepeatedPassword.target.value)}}></input>
        <button type="button" id="buttonHtmlCadastroContinuar" onClick={() => {gravarCadastro()}}>Continuar</button>
        </>
    )
}