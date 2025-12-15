import React , {useState }from 'react'

const Tog= () => {
    const [toggle,setToggle] = useState(true)
  return (
    <div>
        <button onClick={()=>{setToggle(!toggle)}}>Toggle</button>
        {toggle?<h1>Toggle is ON</h1>:<h1>Toggle is OFF</h1>}
    </div>
  )
}

export default Tog;