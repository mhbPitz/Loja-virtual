import React, { useState, useEffect } from 'react'

export default function usePrice() {
    const [selectPrice, setSelectPrice] = useState(null)
    const [stringPrice, setStringPrice] = useState('')

    

    return { selectPrice, setSelectPrice, stringPrice, setStringPrice }
}