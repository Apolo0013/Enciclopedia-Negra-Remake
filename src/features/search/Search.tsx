import './Search.scss'
//componentes
import HeaderNav from '../../shared/components/HeaderNav'
import IntroPage from '../../shared/components/IntroPage'
import SearchBar from './components/SearchBar'
import SearchResult from './components/SearchResult'
import Footer from '../../shared/components/Footer'
//hook
import useSearch from './hook/useSearch'
//translate/traducao
import useTranslation from '../../shared/i18n/useTranslation'

function Search() {
    const {t} = useTranslation()
    const {
        handleSubmit,
        setValueEntry,
        handleInput,
        handleClickInSeggestion,
        valueEntry,
        valuesSearch,
        valuesSeggestion
    } = useSearch()
    return (
        <main className="search">
            <HeaderNav showLine />
            <IntroPage
                title={t("search.intro-title") as string}
                description={t("search.intro-description") as string}
            />
            <div className="wraper-padding">
                <SearchBar
                    handleSubmit={handleSubmit}
                    handleInput={handleInput}
                    setValueEntry={setValueEntry}
                    valueEntry={valueEntry}
                    valuesSeggestion={valuesSeggestion}
                    handleClickInSeggestion={handleClickInSeggestion}
                />
                <SearchResult
                    valuesSearch={valuesSearch}
                    valueEntry={valueEntry}
                />
            </div>  
            <Footer/>
        </main>
    )
}

export default Search