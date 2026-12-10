import { create } from "zustand"
import type { Language } from "../shared/i18n/type"

//localstorage
const LANGUAGE_STORAGE_KEY = "enciclopedia-negra:lang"
const SUPPORTED_LANGUAGES: Language[] = ['EN', 'PT-BR']

/**
 * Essa funcao vai verificar se o valore recebido do localstorage é valido
 *  @param {string} value - valor que serar verificado
*/
function isValidKey(value: string | null): boolean {
    try {
        const valid = typeof value == 'string' && SUPPORTED_LANGUAGES.some(key => key == value)
        return Boolean(valid)
    }
    catch {return false}
}
/**
    * Essa funcao vai manipular o localstorage, setando valores nelas
    * @param {Language} lang - Linguagem disponivel
*/
function setStorage(lang: Language) {
    if (isValidKey(lang)) localStorage.setItem(LANGUAGE_STORAGE_KEY, lang)
}

/**
    * Essa funcao vai manipular o localstorage pegando valor dele
    * @returns {Language} - Vai retorna a lingua presente nel localstorage
 */
function getStorage(): Language {
    const value = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null
    //se existi e se valores for os padroes.
    //existi o risco de quebrar o site todos apenas usando valores que nao deveria existi
    alert(value)
    if (value && isValidKey(value)) {
        alert("VALOR retornado " + value)
        return value //a ultima linguagem selecionada
    }
    else {
        alert("VEIO PARA CA")
        setStorage("PT-BR") // setando por padrao o portugues
        return 'PT-BR'
    }
}

type LanguageStore = {
    language: Language,
    setLanguage: (language: Language) => void
}

export const useLanguageStore = create<LanguageStore>(set => {
    return {
        language: getStorage(),
        setLanguage: (language) => {
            setStorage(language)
            set({language: language})
        }
    }
})