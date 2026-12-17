import { useState } from "react"


function Button_Toggle(){
     const [Isvisble, setIsvible] = useState(true)
     const n1 = () => setIsvible(!Isvisble)
    return(
       
        <>
        
        
        <p>the button is {Isvisble ? "Off" : "On"}</p>
        <button onClick={n1} >Turn {Isvisble ? "On" : "Off"}</button> 
        
        </>
    )
}
export default Button_Toggle