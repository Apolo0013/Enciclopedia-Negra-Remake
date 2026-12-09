export type Language = 'PT-BR' | "EN"

//Essa tipagem diz basicamente que nao saber quantos nivel ded object ele contem
export type LanguageJSON = {
    [key: string] : string | LanguageJSON | TextStyle[]
}
//Essa tipo é pro texto pensonalizador
export type TextStyle = {
    text: string,
    bold?: boolean,
    markingText?: boolean
}

export type OptionLanguage = Record<Language, LanguageJSON>
