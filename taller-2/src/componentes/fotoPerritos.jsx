import React from 'react'
import { Carousel } from 'primereact/carousel';
function FotoPerritos({perritosIMG, razasIMG}) {

    const objeto = []

    for(let i = 0; i < 6; i++){
        objeto.push({img:perritosIMG[i], raza:razasIMG[i]})
    }

    console.log(objeto)

    const responsiveOptions = [
        {
            breakpoint: '1400px',
            numVisible: 2,
            numScroll: 1
        },
        {
            breakpoint: '1199px',
            numVisible: 3,
            numScroll: 1
        },
        {
            breakpoint: '767px',
            numVisible: 2,
            numScroll: 1
        },
        {
            breakpoint: '575px',
            numVisible: 1,
            numScroll: 1
        }
    ];

    const perritosTemplate = (objeto) => {
        return (
            <div className="border-1 surface-border border-round m-2 text-center py-5 px-3">
                <div className="mb-3">
                    <img src={objeto.img} alt="perrito" className="w-6 shadow-2" width="400" height="500"/>
                </div>
                <div>
                    <h4 className="mb-1">{objeto.raza}</h4>        
                </div>
            </div>
        );
    };


    return (
        <>
            <Carousel value={objeto} numVisible={1} numScroll={1} itemTemplate={perritosTemplate} responsiveOptions={responsiveOptions} circular/>
        </>
    )
}

export default FotoPerritos
