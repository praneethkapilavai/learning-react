import { useState , useEffect} from "react";

function StateChangeDemo() {

    
    let [cnt , incCnt] = useState(100)
    let [cnt2 , decCnt] = useState(100)
    
   const changeCnt1 = ()=>{
        incCnt(cnt+1);
   }
   const changeCnt2 = ()=>{
        decCnt(cnt2-1);
   }

  
   useEffect(()=>{
            console.log("Helllo")
       } , [cnt])
    //    we included cnt right now useEffect called only when state is changes for the cnt and not for cnt2
    //     if we want we can remove the [] as 2nd arguement if removed then it will be exexuted after every rendering....
   

    
    return(
        <div className="text-center">
            <h1 className="text-center text-info shadow-lg w-25 mx-auto">hell-0</h1>
             <button className="btn btn-warning"  onClick={changeCnt1}>++</button> 
            <h1>{cnt}</h1>
             <button className="btn btn-warning"  onClick={changeCnt2}>--</button> 
            <h1>{cnt2}</h1>
            {/* <button className="btn btn-success" onClick={changeUsernmae}>change</button>
            <h1>{name}</h1>
            <button className="btn btn-danger" onClick={changeStudent}>Stud</button>
            <h1>{studen.name}</h1>
            <h1>{studen.age}</h1> */}
        </div>
    );

   
}
export default StateChangeDemo;