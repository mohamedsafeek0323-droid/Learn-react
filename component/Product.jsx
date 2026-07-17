import React,{useState} from "react";


function Product(){
const [apidata,setapidata]=useState([])

const apifetch=async ()=>{
 let res= await fetch('https://fakestoreapi.com/products')
 let dat= await res.json()
 setapidata(dat)
}

    return(
        <>
<button onClick={apifetch}>Apidata</button>
      
         {apidata.map((rajini)=>(
            <div>
                <img src={rajini.image}/>
                <h1>title : {rajini.title}</h1>
                <h1>price:{rajini.description}</h1>
            </div>
         ))}



        </>
    )
}








export default Product