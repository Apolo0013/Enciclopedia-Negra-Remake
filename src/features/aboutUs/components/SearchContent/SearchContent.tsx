import './SearchContent.scss'
import '../../aboutUs.scss'
//imagens
import ImgBook from '../../assets/book.svg'
import useTranslation from '../../../../shared/i18n/useTranslation';
import type { TextStyle } from '../../../../shared/i18n/type';

function SearchContent() {
    const {
        t,
        renderTextStyle
    } = useTranslation()

    const pesquisadores: string[] = [
        "Emylle Vitória dos Santos Cruz Silva",
        "Savyu Rayuty Tionacio",
        "Ana Clara dos Santos",
        "Kauany Mayara Amaro Pereira",
        "Vanessa dos Santos Gomes",
        "Walter Alves de Araújo",
        "Joenilly Esther Soares da Silva",
    ];

    const esquerda = pesquisadores.slice(0, 4)
    const direita = pesquisadores.slice(4, 7)   
    
    const p1 = renderTextStyle(t("aboutUs.search-Content.paragraph") as TextStyle[])
    return (
        <section className="section-about search-content">
            <h3>{t("aboutUs.search-Content.title") as string}</h3>
            <p className='about-paragraph'>{p1}</p>
            <div className='dual-list'>
                <ul>
                    {
                        esquerda.map((name, key) => (
                            <li key={key}>
                                <img
                                    src={ImgBook}
                                    alt="Imagem de um livro"
                                />
                                <p>{name}</p>
                            </li>
                        ))
                    }
                </ul>
                <ul>
                    {
                        direita.map((name, key) => (
                            <li key={key}>
                                <img
                                    src={ImgBook}
                                    alt="Imagem de um livro"
                                />
                                <p>{name}</p>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </section>
    )
}

export default SearchContent