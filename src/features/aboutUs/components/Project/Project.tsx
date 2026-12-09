import '../../aboutUs.scss'
import './Project.scss'

import ProjectCards from '../ProjectCards'
import useTranslation from '../../../../shared/i18n/useTranslation'
import type { TextStyle } from '../../../../shared/i18n/type'

function Project() {
    const {
        t,
        renderTextStyle
    } = useTranslation()
    //paragrafos ja traduzidos
    const p1 = (t("aboutUs.project.paragraph-1") as TextStyle[])
    const p2 = (t("aboutUs.project.paragraph-2") as TextStyle[])
    const p3 = (t("aboutUs.project.paragraph-3") as TextStyle[])
    return (
        <section className='section-about section-project'>
            <h2>O PROJETO DE ELETIVA</h2>
            <p className="about-paragraph">{renderTextStyle(p1)}</p>
            <p className="about-paragraph">{renderTextStyle(p2)}</p>
            
            <p className="about-paragraph">{renderTextStyle(p3)}</p>
            <ProjectCards/>
        </section>
    )
}

export default Project