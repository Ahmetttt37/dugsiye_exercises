import { useContext } from "react"
import Lamgusgecontext from "./language"

function LanguageComp (){
    const language = useContext(Lamgusgecontext)
    const message = {
        english: 'yes',
        somali: 'haa'
    }
    return(
        <>
        <h1>{message[language]}</h1>
        </>
    )
}
export default LanguageComp