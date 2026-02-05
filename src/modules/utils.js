import pokeJPList from '../data/pokemon_data.json';

const displayErrorMessage = (title, message) => {
    const htmlContent = `
    <div>${title}</div>
    ${message.map( msg => `<div>${msg}</div>`).join('')}
    `;
    const resultElement = document.querySelector("#js-result");
    if (resultElement) {
        resultElement.innerHTML = htmlContent;
    }
}

export const  KATAKANA_ONLY_PATTERN= /^[ァ-ヶー]+$/;
const POKE_JP_LIST = pokeJPList;

export const ErrorMessageInvalidInput = () => {
    displayErrorMessage(
        "入力エラー！",
        [
            "全角カタカナで入れてくれんかのぅ？",
            "途中で余分なスペースとか入っておらんか？"
        ]
    );
};

export const getPokemonIdByJpName = (name) => {
    const foundData = POKE_JP_LIST.find((p) =>  p.name === name);
    return foundData ? foundData.no : null;
};

export const ErrorMessageNotFound = () => {
    displayErrorMessage(
        "おっと！？",
        [
            "そのポケモンはまだ知られていないようじゃ…",
            "世の中にはまだ知らないポケモンがいっぱいじゃのう。",
            "ふぉっふぉっふぉ"
        ]
    );
};

export const extractJapaneseFlavorText = (dataSpecies) => {
    let JapaneseFlavorText = "カイセツデータガアリマセン";
    if (dataSpecies) {
        const JapaneseEntries = dataSpecies.flavor_text_entries.find((entry) => {
            return entry.language.name === "ja";
        });
        if (JapaneseEntries) {
            JapaneseFlavorText = JapaneseEntries.flavor_text;
            console.log(JapaneseFlavorText);
        }
    }
    return JapaneseFlavorText;
};

export const extractOfficialImage = (dataPoke) => {
    let OfficialImg = "./src/data/ImageNotFound.png";
    if (dataPoke) {
        const OfficialImage = dataPoke.sprites.other["official-artwork"].front_default;
        if (OfficialImage) {
            OfficialImg = OfficialImage;
            console.log(OfficialImg);
        }
    }
    return OfficialImg;
};

export const extractJapaneseCharacter = (dataChar) => {
    let JapaneseCharacter = "";//無いものも多いので空欄
    if (dataChar) {
        const JapaneseCharacters = dataChar.descriptions.find((entry) => {
            return entry.language.name === "ja";
        });
        if (JapaneseCharacters) {
            JapaneseCharacter = JapaneseCharacters.description;
            console.log(JapaneseCharacter);
        }
    }
    return JapaneseCharacter;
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
    const resultElement = document.querySelector("#js-result");
    if (resultElement) {
        resultElement.innerHTML = htmlContent;
    }
};