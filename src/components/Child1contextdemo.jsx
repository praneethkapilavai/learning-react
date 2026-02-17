import React from 'react'
import { useContext } from 'react'
import { counterContextObj } from '../contexts/CounterContext'
import { userContextObj } from '../contexts/UserContext'

function Child1contextdemo() {

    let {counter , increment , decrement} = useContext(counterContextObj)

    let users = useContext(userContextObj)

    return (
    <div className='text-center bg-warning p-5'>
        <h1>Child - 1</h1>
        <h1>Counter : {counter}</h1>
        <button className='btn btn-success m-3' onClick={increment}>+</button>
        <h1>No.of Users : {users.length}</h1>
    </div>
  )

}

export default Child1contextdemo