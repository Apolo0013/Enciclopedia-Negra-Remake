import './HeaderNav.scss'
//imagem
import ImgBurgerMenu from '../../assets/menu-burger.svg'
//componente
import MenuMobile from './MenuMobile'
import MenuDesktop from './MenuDesktop'
//hook
import useHeaderNav from './useHeaderNav'
import useTranslation from '../../i18n/useTranslation'
import LanguageSelector from '../LanguageSelector/LanguageSelector'

type Props = {
    showLine?: boolean,
    posAbsolute?: boolean
}

function HeaderNav({
    showLine = false,
    posAbsolute = false
}: Props) {
    const {t} = useTranslation()
    //hook
    const header = useHeaderNav()
    const {
        isMobile,
        setClickMenuMobile
    } = header

    return (
        <>
            <header
                className="header-nav"
                style={{
                    position: posAbsolute ? 'absolute' : 'relative'
                }}
            >
                <div className='header-nav-icon'>
                    <h2>{t('home.main-title') as string}</h2>
                    { 
                        showLine 
                            ?  <div className="line-icon">
                                    <div></div>
                                </div>
                            : null
                    }
                </div>
                {
                    //Para DeskTop
                    !isMobile
                        ? <MenuDesktop /> // desktop
                        // menu para abrir o container lateral
                        : <div className='menu-burger'
                            onClick={() => {
                                setClickMenuMobile(prev => !prev)
                            }}
                        >
                            <img
                                src={ImgBurgerMenu}
                                alt="Menu burger"
                            />
                        </div>
                }
                {
                    //so fica vivo se for desktop
                    !isMobile
                        ? <>
                            <div className='w-full h-[50%] bg-(--border) place-self-center'></div>
                            <LanguageSelector />
                        </>
                        : null
                }
            </header>
            {
                //Para Mobile
                isMobile
                    ? <MenuMobile useHeaderNav={header} />                    
                    : null
            }
        </>
    )
}

export default HeaderNav