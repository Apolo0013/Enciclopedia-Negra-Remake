import './FeaturesSection.scss'
//imagens
import ImgPeople from '../../assets/people.svg'
import ImgStar from '../../../../shared/assets/star.svg'
import ImgHeart from '../../assets/heart.svg'
//componente
import FeaturesCard from '../FeaturesCard/FeaturesCard'
//traducao/translate
import useTranslation from '../../../../shared/i18n/useTranslation'

function FeaturesSection() {
    const {t} = useTranslation()
    return (
        <section className="wraper-features-section">
            <div className='features-section'>
                <FeaturesCard
                    title={t('features-section.representation-title') as string}
                    description={t("features-section.representation-paragraph") as string}
                    src={ImgPeople}
                />
                <div className="line"></div>
                <FeaturesCard
                    title={t("features-section.history-title") as string}
                    description={t("features-section.history-paragraph") as string}
                    src={ImgStar}
                />
                <div className="line"></div>
                <FeaturesCard
                    title={t("features-section.culture-title") as string}
                    description={t("features-section.culture-paragraph") as string}
                    src={ImgHeart}
                />
            </div>
        </section>
    )
}

export default FeaturesSection