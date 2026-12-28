import { useState } from "react"


function Login(){
    const [name, setname] = useState()
    const [password, setpasword] = useState()
    const [islogin, setlogin] = useState(false)

    const handlogin = (event) => {
        event.preventDefault();
        if(name && password){
            setlogin(true)
        }
    }
    const handlelogout = () => {
      setname('')
      setpasword('')
      setlogin(false)
    }
    if(islogin){
        return(
            <>
            <h1>Welcome, {name}</h1>
            <button onClick={handlelogout}>Logout</button>
            
            </>

        ) 
    }

    return(
        <>
        <h1>Login</h1>
        <form onSubmit={handlogin}>

        
        <div>
            <label htmlFor="">Username: </label>
            <input type="username" placeholder="username" required value={name} onChange={(e) => setname(e.target.value)}/>
            </div>
            <div>
            <label htmlFor="">Password: </label>
            <input type="Password" placeholder="pasword" required value={password} onChange={(e) => setpasword(e.target.value)}/>
            </div>
            <button type="submit">Login</button>
        </form>
        </>
    )
}
export default Login