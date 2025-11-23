import React from 'react'
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

function RazasPerritos({razas}) {

    const datos = [];

    for(let raza in razas){
        let subraza = razas[raza]
        if(subraza.length == 0){
            datos.push({raza, subraza: "No hay subrazas registradas"})
        }
        else{
            subraza.forEach(sub => {
                datos.push({raza, subraza: sub})
            });

        }
    };
    return (
        <>
            <h2>Todas las razas disponibles!</h2>
            <DataTable value={datos} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]}>
                <Column field="raza" header="Raza" sortable></Column>
                <Column field="subraza" header="Subraza"></Column>
            </DataTable>
        
        </>
    )
}

export default RazasPerritos
