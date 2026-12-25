import { useState, useEffect } from "react";

function Timer(){
    const [time, settime] = useState(30)
    const [isruning, setisruning] = useState(false)

    useEffect(() => {
        let timerid;
        if(isruning){
              timerid = setInterval(() => {
            settime((prev) => Math.max(0, prev -1))
        }, 1000)
        }
        return() => clearInterval(timerid)
    }, [isruning, time])
    const handlestart = () =>{
         if (time > 0) {
            setisruning(true);
        }

    } 
    const handlestop = () => setisruning(false) 
    const handleReset = () =>{
        setisruning(false)
        settime(30)
    }

    return(
        <>
        <h1>Countdown Timer</h1>
        <label htmlFor="">Set Time (seconds)</label>
        <input type="number" min={0} value={time} onChange={(e) => settime(Number(e.target.value))} />
        <p>Time Left: {time} seconds</p>
        <button  onClick={handlestart} disabled={isruning || time === 0}>Start</button>
        <button onClick={handlestop} disabled={!isruning}>Stop</button>
        <button onClick={handleReset}>Reset</button>
        </>
    )
}
export default Timer