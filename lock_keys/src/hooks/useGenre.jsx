import React, { useState, useEffect } from 'react'

export default function useGenre() {
    const [selectGenre, setSelectGenre] = useState(null)
    const [stringGenre, setStringGenre] = useState('')

    return { selectGenre, setSelectGenre, stringGenre, setStringGenre }
}