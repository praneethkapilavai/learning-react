import { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  CounterContext  from './contexts/CounterContext.jsx'
import UserContext from './contexts/UserContext.jsx' 
createRoot(document.getElementById('root')).render(
  // <StrictMode>
  
  // providing coutercontext to app so that all can access it..
    <CounterContext >
      <UserContext>
        <App />
      </UserContext>
    </CounterContext>
  // </StrictMode>,
)
