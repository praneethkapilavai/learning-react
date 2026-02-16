import React from 'react'
import Footer from './Footer'
import Header from './Header'
import { Outlet } from 'react-router-dom'

export default function Root() {
  return (
    <div>
        <Header/>


        <div className='container' style={{minHeight:'90vh'}}> 
            <Outlet/>
        </div>


        <Footer/>
    </div>
  )
}

