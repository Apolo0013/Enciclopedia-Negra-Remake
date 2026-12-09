import ImgSearch from '../../../../shared/assets/Search'
import useTranslation from '../../../../shared/i18n/useTranslation'
import ImgArrow from '../../../artists/assets/ImgArrow'
//traducao
import type { suggestionSearch } from '../../hook/type'
//css
import './SearchSuggestion.scss'

type Props = {
    valuesSeggestion: suggestionSearch[],
    onClick: (name: string) => void
}   

function SearchSuggestion({
    valuesSeggestion,
    onClick
}: Props) {
    const {t} = useTranslation()
    return (
        <div className="search-suggestion">
            <h2 className='search-suggestion-title'>{t("search.suggestion-title") as string}</h2>
            <div className="grid-suggestion">
                {
                    valuesSeggestion.map(({id, name}) => (
                        <div className="suggestion"
                            key={id}
                            onClick={() => onClick(name)}
                        >
                            <ImgSearch />
                            <p>{name}</p>
                            <ImgArrow/>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default SearchSuggestion