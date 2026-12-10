import './LanguageSelector.scss'
//imagens
import ImgWorld from '../../assets/world.svg'
import { useLanguageStore } from '../../../stores/language.store'
import { useEffect, useState } from 'react'

type Props = {
    mobile?: boolean,
    height?: string // largura do container que mudar o idioma
}

function LanguageSelector({ height, mobile }: Props) {
    const set = useLanguageStore(state => state.setLanguage)
    const language = useLanguageStore(state => state.language)
    //como sao apenas 2 idiomas vamos fazer um pequeno sistema de alternacao entrem elas
    const [toggle, setToggle] = useState<boolean>(language == 'PT-BR' ? true : false)
    useEffect(() => {
        set(toggle ? "PT-BR" : "EN")
    }, [toggle])
    return (
        <div
            className={`wraper-language-selector ${mobile ? "mobile-language-selector" : ""}`}
            onClick={() => setToggle(prev => !prev)}
        >
            <div
                style={{height}}
                className="language-selector"
                aria-label='Para mudar idioma'
            >
                <img
                    className='img-world'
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