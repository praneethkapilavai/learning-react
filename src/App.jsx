import Header from './components/Header'
import Root from './components/Root'
import Footer from './components/Footer'
import Home from './components/Home'
import Java from './components/Java'
import Nodejs from './components/Nodejs'
import Register from './components/Register'
import Vuejs from './components/Vuejs'
import Technologies from './components/Technologies'
import Login from './components/Login'
import Child1contextdemo from './components/Child1contextdemo'
import Child2contextdemo from './components/Child2contextdemo'
import {createBrowserRouter , RouterProvider} from 'react-router-dom'
function App(){

  const browserRouterObj = createBrowserRouter([
    {
      path : '/', 
      element : <Root/>,
      children : [
          {
            path : '' , 
            element : <Home/>,
          },
          {
            path : 'register' , 
            element : <Register/>,
          },
          {
            path : 'login' , 
            element : <Login/>,
          },
          {
            path : 'technologies' , 
            element : <Technologies/>,
            children : [
              {
                index:true,
                element:<Java/>
              },
              {
                path : 'java',
                element : <Java/>
              },
              {
                path : 'vuejs',
                element : <Vuejs/>
              },
              {
               path : 'nodejs',
                element : <Nodejs/> 
              }
            ]
          }
      ]}
  ])

  return ( 

    // <RouterProvider router={browserRouterObj}/>
    <div className='container'>
      <div className='row'>
        <div className='col-sm-6'>
          <Child1contextdemo/>  
        </div>
        <div className='col-sm-6'>
          <Child2contextdemo/>
        </div>
      </div>
    </div>
    
  )
}

export default App;