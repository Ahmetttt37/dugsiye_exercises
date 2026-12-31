import { useState } from "react"
import Lamgusgecontext from "./language"
import LanguageComp from "./languageComp"

function App() {
  const [lan, setlan] = useState('english')
  const handlechange = () => {
    setlan((prev) => (prev === 'english' ? 'somali' : 'english' ))
  }
  return ( 
    <>
    <Lamgusgecontext.Provider value={lan}>
      <button onClick={handlechange}>swich to {lan === 'english' ? 'soamli' : 'english'}</button>
      <LanguageComp />
    </Lamgusgecontext.Provider>
     
    </>
  )
}

export default App
