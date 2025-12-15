import React ,{createContext} from 'react'

export const AppContext = createContext()

const ContextProvider = (props) => {
    const number = "+919258675889"
    const Name = "Tushar Pundir"
  return (
    <div>
        <AppContext.Provider value={{Name,number}}>
            {props.children}
        </AppContext.Provider>
    </div>
  )
}

export default ContextProvider;