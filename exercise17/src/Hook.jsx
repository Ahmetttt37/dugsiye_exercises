import useCostom from './Costom'

function Hook() {
    const { values, handlechange } = useCostom({
        name: '',
        email: '',
        phone: '',
        massage: ''
    })
    const handlesubmit = (e) => {
        e.preventDefault()
        console.log('from Data', values)
    }
    return(
        <>
        <form onSubmit={handlesubmit}>
            <div>
                <label htmlFor="">Name: </label>
                <input type="text" name='name' value={values.name} onChange={handlechange} />
            </div>
               <div>
                <label htmlFor="">Email: </label>
                <input type="email" name='email' value={values.email} onChange={handlechange} />
            </div>
              <div>
                <label htmlFor="">Phone: </label>
                <input type="tel" name='phone' value={values.phone} onChange={handlechange} />
            </div>
            <div>
                <label htmlFor="">Message: </label>
                <textarea name='massage' value={values.massage} onChange={handlechange} />
            </div>
            <button type="submit">Submit</button>
        </form>
        
        </>
    )
}
export default Hook
