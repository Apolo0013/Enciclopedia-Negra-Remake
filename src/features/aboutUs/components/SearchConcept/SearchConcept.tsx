import './SearchConcept.scss'
//imagens
import ImgPincel from '../../assets/pincel.svg'
import ImgClip from '../../assets/clipboard.svg'
import useTranslation from '../../../../shared/i18n/useTranslation';

function SearchConcept() {
    const {
        t
    } = useTranslation()

    const pesquisadoresConceito: string[] = [
        "Fagner Pereira da Silva",
        "Jhonata Michel França dos Santos",
        "Mayara Maciel da Sá",
        "Ryan da Silva Dias",
    ];

    return (
        <section className='section-about search-concept'>
            <h3>{t("aboutUs.search-Concept.title") as string}</h3>
            <p className='about-paragraph'>{t("aboutUs.search-Concept.paragraph") as string}</p>
            <div className='sub-title'>
                <img
                    src={ImgClip}
                    alt="Imagem de um prancheta"
                />
                <h4>{t("aboutUs.search-Concept.sub-title") as string}</h4>
            </div>
            <ul>
                {
                    pesquisadoresConceito.map((name, key) => (
                        <li key={key}>
                            <img
                                src={ImgPincel}
                                alt="Imagem "
                            />
                            <p>{name}</p>
                        </li>
                    ))
                }
            </ul>
        </section>
    )
}

export default SearchConcept