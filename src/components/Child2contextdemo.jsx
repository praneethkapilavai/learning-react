import React from 'react'
import { useContext } from 'react'
import { counterContextObj } from '../contexts/CounterContext'
import { userContextObj } from '../contexts/UserContext'
function Child2contextdemo() {
    
    let {counter , increment , decrement} = useContext(counterContextObj)

    let users = useContext(userContextObj)

    return (
        <div className='text-center bg-secondary p-5'>
            <h1>Child - 2</h1>
            <h1>Counter : {counter}</h1>
            <button className='btn btn-danger m-3' onClick={decrement}>-</button>
            <h1>No.of Users : {users.length}</h1>
        </div>
  )
}

export default Child2contextdemo