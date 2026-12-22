import React, { useState } from "react";
const Counter=()=>{
    const [count,setCount]=useState(0);

    const increment = () => {
        setCount(count+1);
    }
    const decrement = () => {
        setCount(count-1);
    }

    const reset = () => {
        setCount(0);
    }
   

 const changeColor = count > 0 ? "green" : count < 0 ? "red" : "black";
    const message = count > 0 ? "Above zero" : count < 0 ? "Below Zero" : "Zero";

    return(
        <div style={{textAlign:'center',margin:'-30px'}}>
            <p style={{color:changeColor,fontSize:'60px',fontWeight:'bold'}}>{count}</p>
            <p style={{color:changeColor,fontSize:'20px'}}>{message}</p>
           <div style={{display:'flex',justifyContent:'center',gap:'13px'}}>
            <button onClick={decrement} style={{borderRadius:'5px',width:'60px',height:'30px',border:'1px solid black',backgroundColor:'white'}}>-</button>          
             <button onClick={reset} style={{borderRadius:'5px',width:'60px',height:'30px',border:'hidden',backgroundColor:'Grey'}}>Reset</button>
              <button onClick={increment} style={{borderRadius:'5px',width:'60px',height:'30px',color:'white',backgroundColor:'blue',border:'hidden'}}>+</button>
        </div>
        </div>

    )


}
export default Counter;