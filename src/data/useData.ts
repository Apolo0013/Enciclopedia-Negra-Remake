import { useLanguageStore } from "../stores/language.store"
import artistsEN from "./artists-EN.json"
import artistsPTBR from "./artists-pt-BR.json"
import artist from './artists.temp.json' 
import { type Alfabeto, type ArtistData, type ArtistsData } from "./type"

export const dataPT_BR: ArtistsData = artistsPTBR
export const dataEN: ArtistsData = artistsEN

export function useData() {
    function getDataArtist(letter: string): ArtistData[] {
        const data = currentLanguage == 'PT-BR' ? dataPT_BR : dataEN
        return data[letter as Alfabeto]
    }

    const currentLanguage = useLanguageStore(s => s.language)
    return {
        getDataArtist
    }
}

export default useData