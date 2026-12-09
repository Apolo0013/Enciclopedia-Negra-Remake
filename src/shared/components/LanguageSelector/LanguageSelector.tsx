import './LanguageSelector.scss'
//imagens
import ImgWorld from '../../assets/world.svg'
import { useLanguageStore } from '../../../stores/language.store'
import { useEffect, useState } from 'react'

function LanguageSelector() {
    const set = useLanguageStore(state => state.setLanguage)
    const language = useLanguageStore(state => state.language)
    const [toggle, setToggle] = useState<boolean>(true)
    useEffect(() => {
        set(toggle ? "PT-BR" : "EN")
    }, [toggle])
    return (
        <div
            className="wraper-language-selector"
            onClick={() => setToggle(prev => !prev)}
        >
            <div
                className="language-selector"
                aria-label='Para mudar idioma'
            >
                <img
                    src={ImgWorld}
                    alt="Imagem do mundo"
                />
                <p className={`${language == "PT-BR" ? "" : "no-selector-language"}`}>PT</p>
                <div className='w-full h-[50%] bg-(--border) place-self-center'></div>
                <p className={`${language == "EN" ? "" : "no-selector-language"}`}>EN</p>
            </div>
        </div>
    )
}

export default LanguageSelector