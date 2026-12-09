//hook
import { useNavigate } from 'react-router-dom'
import useTranslation from '../../../../shared/i18n/useTranslation'
//css
import './ContentHome.scss'

function ContentHome() {
    const {t} = useTranslation()
    const nv = useNavigate()
    return (
        <section className='content-home'>
            <h1>{t('home.main-title') as string}</h1>
            <p>{t('home.sub-p') as string}</p>
            <button
                className='btn-show-artist'
                onClick={() => nv("/artists")}
            >{t('home.explore-button') as string}</button>
        </section>
    )
}

export default ContentHome