import React,{useState, useRef} from 'react'

const Practice = () => {
    const [number,setNumber] = useState()
    function cubicNum(num){
        return Math.pow(num,3);
    }
    const result = cubicNum(number);
    
  return (
    <div>
        <input type="text" value={number} onChange={(events)=>setNumber(events.target.value)} />
        <h3>The cubic of this number : {result}</h3>
    </div>
  )
}

export default Practice;