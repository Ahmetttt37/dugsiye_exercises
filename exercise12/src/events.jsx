import { useState } from "react"

function Events (){
    const [count, setcount] = useState(0)
    const handleincreament = () => {
        setcount(count +1)
    }
     const handledecreament = () => {
        if(count > 0){
            setcount(count - 1)
        }
    }
    return(
        <>
        <h1>Count: {count}</h1>
        <button onClick={handledecreament} disabled={count === 0}>Decreament</button>
        <button onClick={handleincreament}>Increament</button>
        
        </>
    )
}
export default Events