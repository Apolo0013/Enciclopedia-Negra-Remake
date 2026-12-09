import './CardArtist.scss'
//imagens
import ImgArrow from '../../../../shared/assets/ImgArrowTail.tsx'
import { useNavigate } from 'react-router-dom'
//traducao
import useTranslation from '../../../../shared/i18n/useTranslation'

type Props = {
    letra: string
}

function CardArtist({ letra }: Props) {
    const {t} = useTranslation()
    const nv = useNavigate()
    //alert('/artists/'+letra)
    return (
        <div className="card-artist">
            <h2 className='card-artist-letra'>{letra}</h2>
            <button
                className='card-artist-btn'
                onClick={() => nv('/artists/'+letra)}
            >
                <p>{t("artists.view-artist-button") as string}</p>
                <ImgArrow/>
            </button>
        </div>
    )
}

export default CardArtist