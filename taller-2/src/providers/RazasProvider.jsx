import React, { useState } from 'react'
import { RazasContext } from './context'
import { getRazas } from '../services/services'

function RazasProvider({children}) {
    const [razas, setRazas] = useState([])
    const [loadingRazas, setLoadingRazas] = useState(false)
    const loadRazas = () =>{
        setLoadingRazas(true)
        getRazas().then((response)=>setRazas(response)).finally(()=>{setLoadingRazas(false)})

    }

    const globalState = {razas, loadRazas, loadingRazas}
    return (
        <RazasContext.Provider value={globalState}>{children}</RazasContext.Provider>
    )
}

export default RazasProvider
