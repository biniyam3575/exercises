import React, { createContext, useState } from 'react'



 export const myContext= createContext();

const MyProvider = ({children}) => {

    const [count,setCount] = useState(0);
    const data={
        count,
        setCount
    }
  return (
    <myContext.Provider value={data}>{children}</myContext.Provider>
  )
}

export default MyProvider