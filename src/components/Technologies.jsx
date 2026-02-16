import React from 'react'
import {createBrowserRouter , RouterProvider} from 'react-router-dom'
import Java from './Java'
import Nodejs from './Nodejs'
import Vuejs from './Vuejs'
import {Outlet} from 'react-router-dom'
import {NavLink} from 'react-router-dom'
export default function Technologies() {

  return (
    <div>
        <ul className='nav d-flex justify-content-center' > 
          <li className='nav-item'>
            <NavLink className='nav-link' to='java'>Java</NavLink>
          </li>
          <li className='nav-item'>
            <NavLink className='nav-link' to='vuejs'>Vuejs</NavLink>
          </li>
          <li className='nav-item'>
            <NavLink className='nav-link' to='nodejs'>Nodejs</NavLink>
          </li>
    </ul>
      <div className='text-center'>
      <Outlet/>
       </div>
    </div>
  )
}

