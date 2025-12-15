import React,{useContext} from 'react'
import { AppContext } from '../../AppContext'

const Contact = () => {
    const {Name,number} = useContext(AppContext);
    
  return (
    <div>
        <h3>Contact:  {Name} and {number} </h3>
        
    </div>
  )
}

export default Contact