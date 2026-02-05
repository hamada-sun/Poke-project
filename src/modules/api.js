import axios from 'axios';

const instance = axios.create({
    baseURL:`https://pokeapi.co/api/v2/`,
    timeout: 5000,
});

const API_PATHS = {
    SPECIES: "pokemon-species",
    POKEMON: "pokemon",
    CHARACTERISTIC: "characteristic"
};

export const fetchPokemonAllData = async (id) => {
    const urlSpecies = `${API_PATHS.SPECIES}/${id}/`;
    const urlPokemon = `${API_PATHS.POKEMON}/${id}/`;
    const urlCharacteristic = `${API_PATHS.CHARACTERISTIC}/${id}/`;

    const apiResponses = await Promise.allSettled([
        instance.get(urlSpecies),
        instance.get(urlPokemon),
        instance.get(urlCharacteristic)
    ]);

    console.log(apiResponses[0].status);
    console.log(apiResponses[1].status);
    console.log(apiResponses[2].status);

    const dataSpecies = apiResponses[0].status === 'fulfilled' ? apiResponses[0].value.data : null;
    const dataPoke = apiResponses[1].status === 'fulfilled' ? apiResponses[1].value.data : null;
    const dataChar = apiResponses[2].status === 'fulfilled' ? apiResponses[2].value.data : null;

    console.log("取得したデータ_Species", dataSpecies);
    console.log("取得したデータ_Poke", dataPoke);
    console.log("取得したデータ_characteristic", dataChar);

    return {
        species: dataSpecies,
        pokemon: dataPoke,
        characteristic: dataChar
    }
};