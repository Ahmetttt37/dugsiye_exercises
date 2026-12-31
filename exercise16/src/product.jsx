
import { useContext } from "react";
import Shoopingcart from "./shoopingcart";

function Product({ itemid, itemname, price }) {

    const { addyocart } = useContext(Shoopingcart);

    const handleadd = () => {
        addyocart({
            id: itemid,
            name: itemname,
            price: price
        });
    };

    return (
        <>
            <p>{itemname}</p>

            <p>Price: ${price}</p>

            <button onClick={handleadd}>
                Add to Cart
            </button>
        </>
    );
}

export default Product;
