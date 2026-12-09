import { useLanguageStore } from "../../stores/language.store";
import { t } from './index'
import type { TextStyle } from "./type";

function useTranslation() {
    function renderTextStyle(textStyle: TextStyle[]): React.ReactNode {
        return (
            textStyle.flatMap(({ text, markingText, bold }) => {
                if (markingText) {
                    return <strong className="marking-text">{text} </strong>
                }
                if (bold) {
                    return <strong>{text} </strong>
                }
                return <span>{text} </span>
            })
        )
    }

    const language = useLanguageStore(s => s.language)
    return {
        t: (key: string) => t(key, language),
        renderTextStyle
    }
}

export default useTranslation