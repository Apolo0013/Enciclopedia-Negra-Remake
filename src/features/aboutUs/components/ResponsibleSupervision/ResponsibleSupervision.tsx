import useTranslation from '../../../../shared/i18n/useTranslation'
import ImgPeople from '../../assets/people'
import './ResponsibleSupervision.scss'

function ResponsibleSupervision() {
    const {
        t
    } = useTranslation()
    return (
        <section className='section-about responsible-supervision'>
            <h2 className='supervision-title'>{t("aboutUs.responsible-Supervision.title") as string}</h2>
            <div className="supervision-content">
                <div className='supervision-img'>
                    <ImgPeople />
                </div>
                <h4>Victor Oliveira da Mota</h4>
                <div className='supervision-wraper-p'>
                    <p>{t("aboutUs.responsible-Supervision.paragraph-1") as string}</p>
                    <p>{t("aboutUs.responsible-Supervision.paragraph-2") as string}</p>
                </div>
            </div>
        </section>
    )
}

export default ResponsibleSupervision