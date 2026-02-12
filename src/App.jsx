import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import Product from './components/Product.jsx';
import StateChangeDemo from './components/StateChangeDemo.jsx';
import ApiDemo from './components/ApiDemo.jsx'
import FormDemo from './components/FormDemo.jsx';
function App() {

    let products=[
      {id:1,name:'laptop',price:45000},
      {id:2,name:'mobile',price:25000},
      {id:3,name:'tablet',price:15000},
    ];



    return (  
      // <div>
      //   { <ApiDemo />}
      // </div>
      <div>
        { <FormDemo/> }
      </div>
    );

}
export default App  