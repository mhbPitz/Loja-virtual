import React, { useEffect, useState } from "react";
import useLogin from "../hooks/useLogin";

export default function OptionLogin( {setSelectPerfil, selectPerfil} ) {
    const { verificarLogin } = useLogin()
    return(
         <>
        <button type="button" id="buttonHtmlLoginVoltar" onClick={() => setSelectPerfil(0)}>X</button>
        <p id="login-h1">Log in</p>
        <p id="loginH5Email">Email</p>
        <input type="text" id="emailHtmlLogin" placeholder="Digite seu email"></input>
        <p id="loginH5Senha">Senha</p>
        <input type="password" id="senhaLoginInput" placeholder="Digite sua senha"></input>
        <button type="button" id="buttonHtmlLoginContinuar" onClick={() => verificarLogin()}>Continuar</button>
        </>
    )
}