
import { useContext } from "react";
import Shoopingcart from "./shoopingcart";

function Cartitem() {

    const { cartitems = [], removecart } = useContext(Shoopingcart);

    return (
        <div>
            <h2>Cart Summary</h2>

            <p>Total Items: {cartitems.length}</p>

            <ul>
                {cartitems.map((cartitem) => (
                    <li key={cartitem.id}>
                        {cartitem.name} - ${cartitem.price}

                        <button onClick={() => removecart(cartitem.id)}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Cartitem;
