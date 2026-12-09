import React, { useEffect, useState } from "react";
import useLogin from "../hooks/useLogin";

export default function OptionLogin({ setSelectPerfil, selectPerfil, logado, setLogado }) {
    const {
        verificarLogin,
        loginEmail, setLoginEmail,
        loginSenha, setLoginSenha,
        resetarUsuario
    } = useLogin(setSelectPerfil, selectPerfil, logado, setLogado);
    return(
         <>
        <button type="button" id="buttonHtmlLoginVoltar" onClick={() => setSelectPerfil(0)}>X</button>
        <p id="login-h1">Log in</p>
        <p id="loginH5Email">Email</p>
        <input type="text" id="emailHtmlLogin" placeholder="Digite seu email" value={loginEmail} onChange={(inputEmail) => {setLoginEmail(inputEmail.target.value)}}></input>
        <p id="loginH5Senha">Senha</p>
        <input type="password" id="senhaLoginInput" placeholder="Digite sua senha" value={loginSenha} onChange={(inputSenha) => {setLoginSenha(inputSenha.target.value)}}></input>
        <button type="button" id="buttonHtmlLoginContinuar" onClick={() => verificarLogin()}>Continuar</button>
        <button type="button" id="buttonHtmlLoginContinuar" onClick={() => resetarUsuario()}>Sair da conta</button>
        </>
    )
}