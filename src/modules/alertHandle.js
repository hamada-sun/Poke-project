import axios from 'axios';
import pokeJPList from '../data/pokemon_data.json';

const instance = axios.create({
    baseURL:`https://pokeapi.co/api/v2/`,
    timeout: 5000,
});

export const getByJpName = (name) => {
    const foundData = pokeJPList.find((p) => {
        return p.name === name;
    });
    return foundData ? foundData.no : "未発見";
};

export const fetchData = async (e) => {
    e.preventDefault();

    const formElement = e.target;
    const formData = new FormData(formElement);

    let pokeName = formData.get('pokeName');
        pokeName = pokeName.trim();

    const katakanaOnlyPattern = /^[ァ-ヶー]+$/;
    if (!katakanaOnlyPattern.test(pokeName)) {
        ErrorMessageInvalidInput();
        return;
    }

    const id = getByJpName(pokeName);
    console.log(pokeName);
    console.log(id);
    if (id === "未発見") {
        ErrorMessageNotFound();
        return;
    }

    const dir00 = "pokemon-species";
    const dir01 = "pokemon";
    const dir02 = "characteristic"

    const url00 = `${dir00}/${id}/`;
    const url01 = `${dir01}/${id}/`;
    const url02 = `${dir02}/${id}/`;

    try {
        const apiResponses = await Promise.allSettled([
            instance.get(url00),
            instance.get(url01),
            instance.get(url02)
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

        let JapaneseFlavorText = "カイセツデータガアリマセン";
        let OfficialImg = "./src/data/ImageNotFound.png";
        let JapaneseCharacter = "";//無いものも多いので空欄

        if (dataSpecies) {
            const JapaneseEntries = dataSpecies.flavor_text_entries.find((entry) => {
                return entry.language.name === "ja";
            });
            if (JapaneseEntries) {
                JapaneseFlavorText = JapaneseEntries.flavor_text;
                console.log(JapaneseFlavorText);
            }
        }

        if (dataPoke) {
            const OfficialImage = dataPoke.sprites.other["official-artwork"].front_default;
            if (OfficialImage) {
                OfficialImg = OfficialImage;
                console.log(OfficialImg);
            }
        }

        if (dataChar) {
            const JapaneseCharacters = dataChar.descriptions.find((entry) => {
                return entry.language.name === "ja";
            });
            if (JapaneseCharacters) {
                JapaneseCharacter = JapaneseCharacters.description;
                console.log(JapaneseCharacter);
            }
        }

        ShowData(id, JapaneseFlavorText, OfficialImg, pokeName, JapaneseCharacter);

    } catch (error) {
        console.error("エラーが発生しました", error);
    }
};

export const ShowData = (
    id,
    JapaneseFlavorText,
    OfficialImg, pokeName,
    JapaneseCharacter
) => {
    const htmlContent = `
    <div>
        <p>図鑑番号: ${id}</p>
        <p>かいせつ: ${JapaneseFlavorText}</p>
        <img src="${OfficialImg}" alt="${pokeName}">
        <p>${JapaneseCharacter}</p>
    </div>
    `;
    document.querySelector("#js-result").innerHTML = htmlContent;
}

export const ErrorMessageNotFound = (error) => {
    const htmlContent =`
    <div>おっと！？</div>
    <div>そのポケモンはまだ知られていないようじゃ…</div>
    <div>世の中にはまだ知らないポケモンがいっぱいじゃのう。</div>
    <div>ふぉっふぉっふぉ</div>
    `;
    document.querySelector("#js-result").innerHTML = htmlContent;
}

export const ErrorMessageInvalidInput = (error) => {
    const htmlContent =`
    <div>全角カタカナで入れてくれんかのぅ？</div>
    <div>途中で余分なスペースとか入っておらんか？</div>
    `;
    document.querySelector("#js-result").innerHTML = htmlContent;
}