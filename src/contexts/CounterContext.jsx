import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const counterContextObj = createContext()  
// create obj outside of thr function so we can export.. 

function CounterContext({children}) {

    let [counter , setCounter] = useState(100)

    function increment(){
        setCounter(counter + 1)
    }

    function decrement(){
        setCounter(counter - 1)
    }

  return (
        <counterContextObj.Provider value={{counter , increment ,decrement}} >
            {children}
        </counterContextObj.Provider>
  )
}

export default CounterContext