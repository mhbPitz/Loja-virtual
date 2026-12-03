import React, { useState, useEffect } from "react";

export default function SelectPrice() {
    return (
        <>
        <select name="" id="" onChange="">
            <option value="0">Filtrar por preço</option>
            <option value="1">Até R$100</option>
            <option value="2">Até R$50</option>
            <option value="3">Até R$30</option>
        </select>
        </>
    )
}