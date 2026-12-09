import './Footer.scss'
//imagens
import ImgEmail from '../../assets/email.svg'
import ImgPhone from '../../assets/phone.svg'
import ImgLinkedin from '../../assets/linkedin.svg'
import ImgAspas from '../../assets/aspas.svg'
//tranaslatee/traducao
import useTranslation from '../../i18n/useTranslation'

function Footer() {
    const {t} = useTranslation()
    const year = new Date().getFullYear()
    return (
        <footer className='wraper-footer'>
            <div className='footer'>
                <div className="footer-card">
                    <h3>{t("footer.legally-justified-title")}</h3>
                    <p>
                        {t("footer.legally-justified-paragraph-text")}
                        {" "}
                        <strong>{t("footer.legally-justified-paragraph-author")}</strong>
                        {" "}
                        {t("footer.legally-justified-paragraph-role")}
                    </p>
                </div>
                <div className="footer-line"></div>
                <div className="footer-card">
                    <h3>{t("footer.contact-title")}</h3>
                    <div className="footer-contact">
                        <div>
                            <img
                                src={ImgEmail}
                                alt="Imagem de email"
                            />
                            <p>victormmota@hotmail.com</p>
                        </div>
                        <div>
                            <img
                                src={ImgPhone}
                                alt="Imagem de um telefone"
                            />
                            <p>(84) 3232 – 6973</p>
                        </div>
                        <div>
                            <img
                                src={ImgLinkedin}
                                alt="Imagem do linkedin"
                            />
                            <p>/victor-mota-supervisor</p>
                        </div>
                    </div>
                </div>
                <div className="footer-card footer-frase">
                    <img
                        src={ImgAspas}
                        alt=""
                    />
                    <h2>{t("footer.phrase-paragraph")}</h2>
                    <h3>– Angela Davis</h3>
                </div>
            </div>
            <div className="copyright">
                <p>© {year} Enciclopédia Negra. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}

export default Footer