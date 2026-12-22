import React, { useState } from "react";
const Step = () => {
     const [step,setstep]=useState(1);
const increment = () => {
    setCount(count + step);
};

const decrement = () => {
    setCount(count - step);
};
  
    return (
        <div style={{marginTop:'50px'}}>
            <h6 style={{margin:'5px'}}>Step size</h6>
            <div style={{display:'flex',gap:'10px',alignItems:'center',justifyContent:'center'}}>
            <button onClick={()=>setstep(1)} style={{backgroundColor:step===1? 'blue':'white' ,color:step===1 ? 'white':'black',width:'210px',height:'30px',borderRadius:'5px',border:'1px solid black'}}>1</button>
            <button onClick={()=>setstep(5)} style={{backgroundColor:step===5? 'blue':'white' ,color:step===5 ? 'white':'black',width:'210px',height:'30px',borderRadius:'5px',border:'1px solid black'}}>5</button>
            <button onClick={()=>setstep(10)}  style={{ backgroundColor:step===10? 'blue':'white' ,color:step===10 ? 'white':'black',width:'210px',height:'30px',borderRadius:'5px',border:'1px solid black'}}>10</button>
            </div>
        </div>
    )
}
export default Step;