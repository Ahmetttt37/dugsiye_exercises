import { useState, useEffect } from "react"

function Mouse1(){
    const [mouse2, setmouse2] = useState({x:0, y:0})
    useEffect(() =>{
        const handlemouse = (e) => {
            setmouse2({x: e.clientX, y: e.clientY})
        }
        window.addEventListener('mousemove', handlemouse)
        return () =>{
            window.removeEventListener('mousemove', handlemouse)
        }
    },[])
    
    return(
        <>
        <div>
            <p>Mouse X: {mouse2.x}</p>
            <p>Mouse Y: {mouse2.y}</p>
        </div>
        </>
    )
}
export default Mouse1