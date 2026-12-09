import './ExhibitionOrganization.scss'
//imagens
import ImgPeople from '../../assets/people'
import ImgTools from '../../assets/tools.svg'
import useTranslation from '../../../../shared/i18n/useTranslation'

function ExhibitionOrganization() {
    const {
        t
    } = useTranslation()

    const content: string[] = [
        "Anny Gabrielli Silva Félix de Lima",
        "Antony Derick Freire da Silva",
        "Brenno Souza de Oliveira",
        "Higor Vinicius Martins de Souza",
        "Jackson Felipe de Castro Cabral",
        "Lívia Beatriz de Souza Nascimento",
        "Samuel Galdino de Oliveira Silva",
    ]

    const esquerda = content.slice(0, 4)
    const direita = content.slice(4, 7)

    return (
        <section className="section-about exhibition-organization">
            <h3>{t("aboutUs.exhibition-Organization.title") as string}</h3>
            <p>{t("aboutUs.exhibition-Organization.paragraph") as string}</p>
            <div className="sub-title">
                <ImgPeople />
                <h4>{t("aboutUs.exhibition-Organization.sub-title") as string}</h4>
            </div>
            <div className="dual-list">
                <ul>
                    {
                        esquerda.map((name, key) => (
                            <li key={key}>
                                <img
                                    src={ImgTools}
                                    alt=""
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
                                    src={ImgTools}
                                    alt=""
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

export default ExhibitionOrganization