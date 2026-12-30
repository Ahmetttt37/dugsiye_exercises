import { useReducer } from "react"

const inialstate = {
     countA: 0,
      countB: 0,
    };
const Reducer = (State, action) => {
    switch (action.type){
        case "increamentA":
            return {...State, countA: State.countA +1}
    
        case "decreamentA":
            return {...State, countA: Math.max(0, State.countA -1)}

            case "increamentB":
            return {...State, countB: State.countB +1}
    
        case "decreamentB":
            return {...State, countB: Math.max(0, State.countB -1)}

        case "reset":
            return inialstate
        default:
            return State    
    }
}
function Counter1 (){
    const [State, dispatch] = useReducer(Reducer, inialstate)
    return(
        <>
        
        <h1>Double Counter</h1>
        <div>
        <h3>Counter A: {State.countA}</h3>
        <button onClick={() => dispatch({ type: 'decreamentA'})} disabled={State.countA === 0}>-A</button>
        <button onClick={() => dispatch({ type: 'increamentA'})}>+A</button>
        </div>
          <div>
        <h3>Counter B: {State.countB}</h3>
        <button onClick={() => dispatch({ type: 'decreamentB'})} disabled={State.countB === 0}>-B</button>
        <button onClick={() => dispatch({ type: 'increamentB'})}>+B</button>
        </div>
        <button onClick={() => dispatch({type: 'reset'})}>Reset Both</button>
        
       
       


        </>
    )
}
export default Counter1