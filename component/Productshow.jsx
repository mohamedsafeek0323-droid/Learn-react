import React, { useState } from "react";
import image from "../assets/office.jpg"
function ProductShow() {
 const [apidate,setapidata]=useState([])


 const api=async ()=>{
    let ref= await fetch('https://fakestoreapi.com/products')
    let eve= await ref.json()
    setapidata(eve)
 }
 
api()
    


    return (
        <>
       

    

                       {apidate.map((vi)=>(
                        <>

                             <div className="design">
                           <img src={vi[1]?.image} alt="office" />



                           

                     
                  
             

                <div className="type">
                    <h3>HIGH PERFORMANCE LAPTOP</h3>
                </div>

                <div className="title">
                    <h2>  UltraBook pro X</h2>
                </div>
                <div className="detail">
                    <p> Cutting-edge performance with Intel Core i9, 32GB RAM, and a 1TB SSD in a sleek, lightweight design.</p>

                </div>

                <div className="display">
                   <ul>
                       <li>4K Display</li>
                          <li>16-Hour Battery</li>
                                  <li>Thunderbolt 4</li>
                   </ul>

                </div>

                     <div className="price">
                        <div className="old">$2,499</div>
                        <div className="new">$1,999</div>
                     </div>

                     <button>Add to Cart</button>
                  <div className="review">
                    <p>⭐⭐⭐⭐⭐ 245 Product</p>
                  </div>
                  <div className="stock">
                             <p>In Stock</p>
                  </div>

            </div>

   </>
                       ))}




              </>
    )
}
export default ProductShow