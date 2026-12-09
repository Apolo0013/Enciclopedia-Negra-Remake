import en from './locales/en.json'
import pt_br from './locales/pt-BR.json'
import type { Language, LanguageJSON, OptionLanguage, TextStyle } from './type'

//linguagem disponivels
const languages: OptionLanguage = {
    "PT-BR": pt_br,
    EN: en
}


export function t(key: string, languageTarget: Language): string | TextStyle[] {
    const keys = key.split('.')

    //object do conteudo da traducao
    let value: string | LanguageJSON | TextStyle[] = languages[languageTarget]
    for (const item of keys) {
        if (
            typeof value !== 'object' ||
            value === null ||
            Array.isArray(value) ||
            !(item in value)
        ) {
            return key
        }
        value = value[item]
    }
    return Array.isArray(value) || typeof value === 'string' ? value : key
}