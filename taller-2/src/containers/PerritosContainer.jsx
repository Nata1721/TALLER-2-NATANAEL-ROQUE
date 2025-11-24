import React, { useContext, useEffect } from 'react'
import { PerritosContext, RazasContext } from '../providers/context'
import { ProgressSpinner } from 'primereact/progressspinner';
import RazasPerritos from '../componentes/razasPerritos';
import FotoPerritos from '../componentes/fotoPerritos';
import { Button } from 'primereact/button';

function PerritosContainer() {

    const {loadPerritos, perritos, loadingPerritos} = useContext(PerritosContext)
    const {loadRazas, razas, loadingRazas} = useContext(RazasContext)
    
    useEffect(()=>{
        loadPerritos();
        loadRazas();

    },[])

    if(loadingPerritos || loadingRazas){
        return <>
            <div className='mt-5 mx-auto text-center'>
                <h1>Cargando Perritos...</h1>
                <ProgressSpinner />
            </div>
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
            <div className="row">
                <div className="col-6 mt-2 mx-auto text-center">
                    <Button label='More perritos!' severity='info' onClick={()=>loadPerritos()} ></Button>
                    <FotoPerritos perritosIMG={perritos} razasIMG={razasIMG}></FotoPerritos>
                    
                </div>
                <div className="col-6">
                    <RazasPerritos razas={razas}></RazasPerritos>
                </div>
            </div>
        </>
    )
}

export default PerritosContainer
