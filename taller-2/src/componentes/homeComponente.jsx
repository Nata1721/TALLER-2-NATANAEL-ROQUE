import React from 'react'
import perritoFoto from "../assets/perrito.png"
function HomeComponente() {
    return (
        <>
            <h1>PERRITOS!</h1>
            <h2>Este taller hace uso de Dog API de dog.ceo para mostrar aleatoriamente imagenes de perritos junto 
                con todas las razas disponibles en la API y las subrazas asociadas a estas.</h2>
            
            <h2>Para cada perrito se puede ver la raza asociadas a este, cada raza fue formateada directamente desde 
                la URL de la respectiva imagen de cada uno. Mientras que en la tabla se transformaron los datos para que en 
                cada columna se mostrara la raza y también, las subrazas asociadas si es que se encuentran registradas.</h2>

            <h2>Arriba del carrusel de perritos encontrarás un botón para generar aún más perritos!!!</h2>

            <img src={perritoFoto} alt="perritoFoto" width={400} height={400}/>

            <h3>Taller desarrollado por Natanael Roque</h3>
        </>
    )
}

export default HomeComponente
