import './MenuDesktop.scss'
//Imagem
import ImgSearch from '../../../assets/Search'
//hook
import { useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import useTranslation from '../../../i18n/useTranslation'

function MenuDesktop() {
    //hook
    const {t} = useTranslation()
    const location = useLocation()
    type namesPages = "home" | "artists" | "about-us" | "search"
    const namePage = location.pathname.split('/')[2] as namesPages  
    const nav = useNavigate()
    return (
        <nav className='nav-main'>
            <ul>
                <li
                    className={namePage == "home" ? 'active-rota' : ''}
                    onClick={() => nav('/home')}
                >
                    {t('headernav.start-button') as string}
                </li>
                <li
                    className={namePage == 'artists' ? 'active-rota' : ''}
                    onClick={() => nav('/artists')}
                >
                    {t('headernav.artists-button') as string}
                </li>
                <li
                    className={namePage == "about-us" ? 'active-rota' : ""}
                    onClick={() => nav('/about-us')}
                >
                    {t('headernav.about-button') as string}
                </li>
                <li
                    className={namePage == 'search' ? "active-rota" : ""}
                    onClick={() => nav("/search")}
                >
                    <ImgSearch/>
                </li>
            </ul>
        </nav>
    )
}

export default MenuDesktop