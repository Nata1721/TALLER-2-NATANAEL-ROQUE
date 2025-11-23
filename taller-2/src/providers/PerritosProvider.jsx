import React, { Children, useState } from 'react'
import { PerritosContext } from './context'
import { getPerritos } from '../services/services'

function PerritosProvider({children}) {
    const [perritos, setPerritos] = useState([])
    const [loadingPerritos, setLoadingPerritos] = useState(false)
    const loadPerritos = ()=>{
        setLoadingPerritos(true)
        getPerritos().then((response)=>setPerritos(response)).finally(()=>{setLoadingPerritos(false)})
        
    }


    const globalState = {perritos, loadPerritos, loadingPerritos};

    return (
        <PerritosContext.Provider value={globalState}>{children}</PerritosContext.Provider>
    )
}

export default PerritosProvider
