import axios from "axios";

const URL_PERRITOS = "https://dog.ceo/api/breeds/image/random/3";
const URL_RAZAS = "https://dog.ceo/api/breeds/list/all";

const getPerritos = async()=>{

    const response = await axios.get(URL_PERRITOS);
    const perritos = response.data.message;
    
    

    return perritos;


}

const getRazas = async()=>{
    const response = await axios.get(URL_RAZAS);
    const razas = response.data.message;
    
    return razas;
}

export {getPerritos, getRazas};

    
