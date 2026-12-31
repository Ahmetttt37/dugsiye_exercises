
import { useState } from "react"
import Product from "./product"
import Shoopingcart from "./shoopingcart"
import Cartitem from "./cartitem"

function App() {

  const [item1, setitem] = useState([])

  const Addtocart = (product) => {
    setitem([...item1, product])
  }

  const removeform = (itemid) => {
    setitem(item1.filter((Cartitem) => Cartitem.id !== itemid))
  }

  const value = {
    cartitems: item1,
    addyocart: Addtocart,
    removecart: removeform
  }

  return (
    <>
      <Shoopingcart.Provider value={value}>

        <Product itemid={1} itemname="Widget" price={19.99} />

        <Product itemid={2} itemname="Gadget" price={29.99} />

        <Cartitem />

      </Shoopingcart.Provider>
    </>
  )
}

export default App
