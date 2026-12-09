import './ProjectCards.scss'
//imagens
import ImgMicro from '../../assets/micro.svg'
import ImgLight from '../../assets/light.svg'
import ImgPeople from '../../assets/people.svg'
import ImgStar from '../../../../shared/assets/star.svg'
import useTranslation from '../../../../shared/i18n/useTranslation'

function ProjectCards() {
    type contentProjectCards = {
        src: string,
        title: string,
        description: string
    }

    const {
        t
    } = useTranslation()
    const content: contentProjectCards[] = [
        {
            src: ImgMicro,
            title: t("aboutUs.project.cards.card-1.title") as string,
            description: t("aboutUs.project.cards.card-1.description") as string
        },
        {
            src: ImgLight,
            title: t("aboutUs.project.cards.card-2.title") as string,
            description: t("aboutUs.project.cards.card-2.description") as string
        },
        {
            src: ImgPeople,
            title: t("aboutUs.project.cards.card-3.title") as string,
            description: t("aboutUs.project.cards.card-3.description") as string
        },
        {
            src: ImgStar,
            title: t("aboutUs.project.cards.card-4.title") as string,
            description: t("aboutUs.project.cards.card-4.description") as string
        }
    ]
    console.log(content)
    return (
        <div className="project-grid">
            {
                content.map(({
                    title, src, description
                }, key) => (
                    <div className="project-card" key={key}>
                        <div className="project-card-wraperImg">
                            <img
                                src={src}
                                alt=""
                            />
                        </div>
                        <div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default ProjectCards