import './Artists.scss'
//componentes
import HeaderNav from '../../shared/components/HeaderNav/HeaderNav'
import ArtistsGrid from './components/ArtistsGrid'
import FeaturesSection from './components/FeaturesSection'
import Footer from '../../shared/components/Footer/Footer'
import IntroPage from '../../shared/components/IntroPage'
//translate/traducao
import useTranslation from '../../shared/i18n/useTranslation'


function Artists() {
    const {t} = useTranslation()
    return (
        <main className="artists">
            <HeaderNav showLine />
            <IntroPage
                title={t("artists.intro-title") as string}
                description={t("artists.intro-description") as string}
            />
            <ArtistsGrid />
            <FeaturesSection />
            <Footer/>
        </main>
    )
}

export default Artists