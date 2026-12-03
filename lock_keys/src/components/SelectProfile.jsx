import React, { useEffect, useState } from 'react'

export default function SelectProfile({selectPerfil, setSelectPerfil}) {

    return (
        <>
        <select name="" id="" value={selectPerfil} onChange={(e) => setSelectPerfil(e.target.value)}>
          <option value="0">nome_usuario</option>
          <option value="1">cadastro</option>
          <option value="2">login</option>
        </select>
        </>
    )
}