import './ProjectCreation.scss'
import '../../aboutUs.scss'
import ImgPeople from '../../assets/people'
import useTranslation from '../../../../shared/i18n/useTranslation';

function ProjectCreation() {
    const {
        t
    } = useTranslation()

    const people = [
        {
            nome: t("aboutUs.project-Creation.people.people-1.name"),
            sobre: t("aboutUs.project-Creation.people.people-1.about")
        },
        {
            nome: t("aboutUs.project-Creation.people.people-2.name"),
            sobre: t("aboutUs.project-Creation.people.people-2.about")
        },
        {
            nome: t("aboutUs.project-Creation.people.people-3.name"),
            sobre: t("aboutUs.project-Creation.people.people-3.about")
        }
    ];

    return (
        <section className='section-about project-creation'>
            <h3>{t("aboutUs.project-Creation.title") as string}</h3>
            <p className='about-paragraph'>{t("aboutUs.project-Creation.paragraph") as string}</p>
            <ul>
                {
                    people.map(({nome, sobre}, key) => (
                        <li key={key}>
                            <ImgPeople />
                            <p><strong>{nome as string}</strong> — {sobre as string}</p>
                        </li>
                    ))
                }
            </ul>
        </section>
    )
}

export default ProjectCreation
