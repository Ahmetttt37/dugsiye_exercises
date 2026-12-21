import React, { useState, useEffect } from 'react';

function Titlechange(){
    const [Title, setTitle] = useState("Hello")
    const [Name, setName] = useState('')
    useEffect(() => {
        if(!Name){
            document.title = "Welcome"
        }else{
           document.title =  `${Name}, ${Title}`

        }
        
    },[Name, Title])
    return(
        <>
        
        <h1>Enter Your Name:</h1>
        <input type="name" placeholder="nmae"  value={Name} onChange={(e) => setName(e.target.value)}/>
        <h1>Choose Greating</h1>
        <input type="text" value={Title} onChange={(e) => setTitle(e.target.value)} />
        </>
    )

}

export default Titlechange