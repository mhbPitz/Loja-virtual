import React, { useState, useEffect } from "react";
import ShowGames from "./ShowGames";
import ShowCart from "./ShowCart";

export default function OptionUser( { stringGenre, stringPrice }) {
    return (
        <>
        <ShowGames stringGenre={stringGenre} stringPrice={stringPrice} />
        <ShowCart />
        </>
    )
}