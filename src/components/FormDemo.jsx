import { useForm } from "react-hook-form";
function FormDemo(){

    // states

    let {register , handleSubmit} = useForm()

    // useform is a hook function returns an object 
    // but here we are destucturing 2 properties only which we need..
    
    //  we need to register each and every input field in the form 
    //  for this we can write just {...register("name")}

    // return react elements

    let submitForm = (data) => {
        console.log(data)
        //  we can write the logic whatever we want like send the data to an API or store it ti BackEnd etc...
    }

    return(
        <div className="container" >
            <form action="" className="mx-auto w-50 mt-5"  onSubmit={handleSubmit(submitForm)}>

                {/* Username */} <input type="text" placeholder="Username" {...register("name")} className="form-control mb-3"  />

                {/* Age */} <input type="number"  placeholder="Age" {...register("age")} className="form-control mb-3" />

                {/* Course */}
                <select  className="form-select mb-3" {...register("course")} >
                    <option value="cse">CSE</option>
                    <option value="aiml">AIML</option>
                    <option value="ds">DS</option>
                    {/* here the data that is going to submit is (ds) which we entered in value .. not (DS)  */}
                </select>

                {/* Skills */}
                {/* <div className="mb-3">
                    <div className="form-check">
                        <input type="text"  name="" id="" />
                    </div>
                </div> */}

                <button type="submit" className="btn btn-success">Submit</button>
            </form>
        </div>
    )
    // as soon as we click the Submit button it goes to onSubmit and call handeSubmit and then handeSubmit will take function as an argurment  (submitForm) by passing the data we entered in the form 

    // two types of buttons

    // <button type="button">Submit</button> ---> generate onClick  event
    // <button type="submit">Submit</button> ---> generate onSubmit  event at form level


}
export default FormDemo;