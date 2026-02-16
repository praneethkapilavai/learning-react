import React from 'react'
import {NavLink} from 'react-router-dom'
export default function Header() {
  return (
    <ul className='nav d-flex justify-content-around' > 
          <li className='nav-item'>
            <NavLink className='nav-link' to=''>Home</NavLink>
          </li>
          <li className='nav-item'>
            <NavLink className='nav-link' to='register'>Register</NavLink>
          </li>
          <li className='nav-item'>
            <NavLink className='nav-link' to='login'>Login</NavLink>
          </li>
          <li className='nav-item'>
            <NavLink className='nav-link' to='technologies'>Technologies</NavLink>
          </li>
    </ul>
  )
}
