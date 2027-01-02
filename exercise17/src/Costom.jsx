import { useState } from 'react'

function useCostom(initialstate){
    const [values, setValues] = useState(initialstate)

    const handlechange = (e) => {
        const {name, value} = e.target
        setValues({
            ...values,
            [name]: value
        })
        
    }

       return { values, handlechange }
}
export default useCostom