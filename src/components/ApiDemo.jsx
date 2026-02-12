import { useState , useEffect } from "react"

function ApiDemo(){

    //state

    let [users , setUsers] = useState([]) 

    const getData = async() =>{
        let res = await fetch("https://dummyjson.com/users")
        let data = await res.json()
        let dat = data.users
        // console.log(x)
        setUsers(dat)
    }
    
    useEffect(()=>{
        getData()
    },[])
    
    //  here a major problem is occuring there is an infine loop of API requests if we ignore this []  array as the 2nd     arguement  ie . getData is called and setUsers(dat)==> state is chaneged 
    // when state changes getData is again called and again state is gonna change so loop never ends...
    //  so we need to pass empty array []  ie.  I only want data at the  initial rendering  and dont want to fetch the data again when any state changed 
    // id we want to fetch the data when a particular elemnts state is chanegd then we can supplt the variable name in the array so that 
    // getData() is called at initial rendering and whenever the state of the argument passed changes...  

    /*
        useEffect(()=>{
        getData()               =====    getData()
        })
    

        ie if you dont mention the [] as arguement then it s no use of writing useEffect
    */

    // return
    return(
        <div className="text-center">
            <h1 className="text-primary display-3">Api Demo</h1>

            <table className="table">
                <thead>
                    <tr>
                        <th>Id </th>
                        <th>Firstname</th>
                        <th>Lastname</th>
                    </tr>
                </thead>
                
                <tbody>
                    {users.map((user)=>(
                        <tr key={user.id}>
                            <td>{ user.id}</td>
                            <td>{user.firstName }</td>
                            <td>{user.lastName}</td>
                        </tr>
                        
                    ))}
                </tbody>
            </table>
        </div>
    )
}
    export default ApiDemo;
