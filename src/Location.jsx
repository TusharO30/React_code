import React,{createContext} from 'react'
import Room from './assets/component/room';

export const Bottle = createContext();
const Location = (props) => {
    const Name = "Tushar Pundir"
    const RoomNo = "A208"
    const Roommate = "4"
  return (
    <div>
        <Bottle.Provider value={{Name,RoomNo,Roommate}}>
            {props.children}
        </Bottle.Provider>
    </div>
  )
}

export default Location