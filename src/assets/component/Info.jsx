import React,{useContext} from 'react'
import { Bottle } from '../../Location'

const Info = () => {
    const {Name,RoomNo,Roommate} = useContext(Bottle)
  return (
    <div>
        <h4>Info:{Name} ,{RoomNo},{Roommate}</h4>
    </div>
  )
}

export default Info