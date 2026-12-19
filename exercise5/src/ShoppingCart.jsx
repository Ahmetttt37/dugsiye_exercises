import { useState } from "react"


function ShoppingCart(){
    const [Product, setProduct] = useState ([])
    const [ProductName, setProductName] = useState ("")
    const [ProductPrice, setProductPrice] = useState ("")

    function addproduct (){
        if(ProductName.trim() !== "" && ProductPrice.trim() !== ""){
            const newproduct = {
                id : Date.now(),
                name : ProductName.trim(),
                price : parseFloat(ProductPrice),
                quantity : 1,

            }
            setProduct([...Product, newproduct])
            setProductName("")
            setProductPrice("")
        }
        
    }
    const increasequantity = (id) => {
       const updateproduct = Product.map((Products) =>
    Products.id === id
        ? {...Products, quantity: Products.quantity + 1}
        : Products
);
        setProduct(updateproduct)
    }
        const decreasequantity = (id) => {
       const updateproduct1 = Product.map((Products) =>
    Products.id === id && Products.quantity > 1 
        ? {...Products, quantity: Products.quantity - 1}
        : Products
);
        setProduct(updateproduct1)
    }

     const removeProduct = (id) => {
    const updatedProducts = Product.filter((product) => product.id !== id);
    setProduct(updatedProducts);
  };

  // Calculate total price
  const totalPrice = Product.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
    
    return(
        <>
        <h1>Simple Shopping Cart</h1>
        <h3>Add Cart</h3>
        <div>
            <input type="text" placeholder="Product Name" value={ProductName} onChange={(e) => setProductName(e.target.value)} />
             <input type="number" min="0"  placeholder="Price" value={ProductPrice} onChange={(e) => setProductPrice(e.target.value)}/>
             <button onClick={addproduct}>add cart</button>
        </div>
        
        
            {Product.length > 0 ?(
                <div>
                    <h3>Product in Cart</h3>
                    <ul>
                        {Product.map((Products1) => (
                            <li key={Products1.id}>
                                <strong>{Products1.name}</strong> - ${Products1.price.toFixed(2)}
                                <div>
                                    Quantity: 
                                    <button onClick={() => decreasequantity(Products1.id)}> - </button>
                                    {Products1.quantity}
                                    <button onClick={() => increasequantity(Products1.id)}> + </button>
                                </div>
                                <button onClick={() => removeProduct(Products1.id)}>Remove</button>

                            </li>


                        ))}
                        
                        
                       



                        
                    </ul>
                     <h4>Total Price: ${totalPrice.toFixed(2)}</h4>
                    
                </div>
                ) : (
                     <p>The cart is empty.</p>
                
                
            )}
            
        
        
        </>
    )
}
export default ShoppingCart