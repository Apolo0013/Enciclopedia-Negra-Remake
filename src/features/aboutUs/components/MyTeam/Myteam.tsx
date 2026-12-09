import './MyTeam.scss'
import '../../aboutUs.scss'

import ImgAfrica from '../../assets/africa.svg'
import useTranslation from '../../../../shared/i18n/useTranslation'
import type { TextStyle } from '../../../../shared/i18n/type'

function MyTeam() {    

    const {
        t,
        renderTextStyle
    } = useTranslation()
    const p1 = (t("aboutUs.my-team.paragraph-1")) as TextStyle[]
    const p2 = (t("aboutUs.my-team.paragraph-2")) as TextStyle[]
    const p3 = (t("aboutUs.my-team.paragraph-3")) as TextStyle[]
    return (
        <section className='section-about section-myTeam'>
            <div>
                <h2>{t("aboutUs.my-team.title") as string}</h2>
                <p className="about-paragraph">{renderTextStyle(p1)}</p>
                <p className="about-paragraph">{renderTextStyle(p2)}</p>
                <p className="about-paragraph">{renderTextStyle(p3)}</p>
            </div>
            <img
                className='img-africa'
                src={ImgAfrica}
                alt="Imagem do continente africa"
            />
        </section>
    )
}

export default MyTeam