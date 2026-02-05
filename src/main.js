import { fetchPokemonAllData } from './modules/api';
import {
    KATAKANA_ONLY_PATTERN,
    ErrorMessageInvalidInput,
    getPokemonIdByJpName,
    ShowData,
    ErrorMessageNotFound,
    extractJapaneseFlavorText,
    extractOfficialImage,
    extractJapaneseCharacter
} from './modules/utils';

const handleFormSubmit = async (e) => {
    e.preventDefault();

    const formElement = e.target;
    const formData = new FormData(formElement);

    let pokeName = formData.get('pokeName');
        pokeName = pokeName.trim();

    if (!KATAKANA_ONLY_PATTERN.test(pokeName)) {
        ErrorMessageInvalidInput();
        return;
    }

    const id = getPokemonIdByJpName(pokeName);
    console.log(pokeName);
    console.log(id);

    if (id === null) {
        ErrorMessageNotFound();
        return;
    }

    try {
        const { species, pokemon, characteristic} = await fetchPokemonAllData(id);
        const JapaneseFlavorText = extractJapaneseFlavorText(species);
        const OfficialImg = extractOfficialImage(pokemon);
        const JapaneseCharacter = extractJapaneseCharacter(characteristic);

        ShowData(id, JapaneseFlavorText, OfficialImg, pokeName, JapaneseCharacter);
    } catch (error) {
        console.error("エラーが発生しました", error);
    }
};

const form = document.getElementById('js-form');
if (form) {
    form.addEventListener('submit', handleFormSubmit);
};