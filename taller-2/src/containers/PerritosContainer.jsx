import React, { useContext, useEffect } from 'react'
import { PerritosContext, RazasContext } from '../providers/context'
import { ProgressSpinner } from 'primereact/progressspinner';
import RazasPerritos from '../componentes/razasPerritos';

function PerritosContainer() {

    const {loadPerritos, perritos, loadingPerritos} = useContext(PerritosContext)
    const {loadRazas, razas, loadingRazas} = useContext(RazasContext)
    console.log(razas)
    useEffect(()=>{
        loadPerritos();
        loadRazas();

    },[])

    if(loadingPerritos && loadingRazas){
        return <>
            <p>Cargando Perritos...</p>
            <ProgressSpinner />
        </>
        
    }

    function formatearRaza(url){
        const partes = url.split("/breeds/")[1]
        const raza = partes.split("/")[0]
        return raza.replace(/-/g," ").replace(/\b\w/g, (letra)=>letra.toUpperCase());
    }

    
    const razasIMG = perritos.map(url => formatearRaza(url))

    

    return (
        <>
            <div>
                {perritos.map(p=><img src={p} alt="perrito" width="300px" height="400px"    />)}
            </div>
            <div>
                {razasIMG.map(r=><label>{r}</label>)}
            </div>
            
            <RazasPerritos razas={razas}></RazasPerritos>
            
        </>
    )
}

export default PerritosContainer
