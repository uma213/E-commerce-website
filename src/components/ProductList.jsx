import { useEffect, useState } from "react";


function ProductList(){
  const [ products, setProducts]=useState()
  useEffect(
    ()=>{
      async function fetchdata(){
        const response= await fetch("https://fakestoreapi.com/products/")
        const data= await response.json()
        setProducts(data)
      }
      fetchdata()
    }
    ,[] /*dependency array*/
  )
  
return(<>{
  // JSON.stringify(products)
}
<div className="card-container">
{ products ?
  products.map((item)=>{
    return(
      <div  className="card" key={item.id}>
        <img src={item.image} />
        <h2> {item.title}</h2>
        <p>{item.description}</p>
        <h2> {item.price}</h2>
      </div>
    )
   }): "loading"
}
</div>
</>);
}
export default ProductList;