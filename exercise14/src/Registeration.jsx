import { useReducer } from "react"
const inialState = {
    step: 1,
    firstName: '',
    lastName: '',
    Email: '',
    Phone: '',
};

const Reducer = (state, action) => {
    switch (action.type){
        case 'Update':
            return {
                ...state, [action.field]: action.value,
            }
        case 'next_step':
            return {
                ...state, step: state.step + 1,
            }
        case 'pravios':
            return {
                ...state, step: state.step - 1,
            }
        case 'reset':
            return inialState;
        default:
            return state
    }


}
function Registeration (){

    const [state, dispathc] = useReducer(Reducer, inialState)

    const handlechange = (e) => {
        dispathc({
            type: 'Update',
            field: e.target.name,
            value: e.target.value
        })
    }
    const Next_step = () => dispathc({type: 'next_step'})
    const Pravios = () => dispathc({type: 'pravios'})
    const Reset = () => dispathc({type: 'reset'})

    const handleSubmit = () => {
        alert('succesfuly!'),
        Reset()
    }
    return(
        <>
        <h1>Multi-Step Registeration</h1>
        <form onSubmit={(e) => {
    e.preventDefault();
    Next_step();
}}>
        {
            state.step === 1 &&(
        <div>
            <h2>Step 1: profile</h2>
            <label htmlFor="">First Name:</label>
            <input type="name" name="firstName" placeholder="First Name" required value={state.firstName}  onChange={handlechange} /><br />
            <label htmlFor="">Last Name:</label>
            <input type="name" name="lastName" placeholder="First Name" required value={state.lastName} onChange={handlechange} /><br />
            <button type="submit" >Next</button>
        </div>
            )
        
         }
               {
            state.step === 2 &&(
        <div>
            <h2>Step 2: profile</h2>
            <label htmlFor="">Emali:</label>
            <input type="email" name="Email" placeholder="Emali" required value={state.Email} onChange={handlechange} /><br />
            <label htmlFor="">Phone:</label>
            <input type="tel" name="Phone" placeholder="phone" required value={state.Phone} onChange={handlechange} /><br />
            <button type="pravios" onClick={Pravios}>Back</button>
            <button type="submit" >Next</button>
            
        </div>
            )
        
         }
         </form>
         {
            state.step === 3 &&(
                <div>
                <h2>Step 2: profile</h2>
                <p>
                    <strong>First Name:</strong>{state.firstName}
                </p>
                 <p>
                    <strong>Last Name:</strong>{state.lastName}
                </p>
                 <p>
                    <strong>Email:</strong>{state.Email}
                </p>
                 <p>
                    <strong>Phone:</strong>{state.Phone}
                </p>
                <button onClick={Pravios}>back</button>
                <button onClick={handleSubmit}>conform</button>
                </div>
            )
         }
        
        </>
    )
}
export default Registeration