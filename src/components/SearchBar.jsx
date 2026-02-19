import React from 'react'
import { useForm } from 'react-hook-form'
function SearchBar({handleSearch}) {

  let {register , handleSubmit} = useForm()

  const submitForm = (newCity)=>{
      handleSearch(newCity.city)
  }

  return (

    <div>
      <form className='w-50 mx-auto my-5' onSubmit={handleSubmit(submitForm)}>
            <input className='form-control' placeholder='Enter City Name'  {...register("city")  } />
            <button className='submit btn btn-success mt-3'>Search</button>
      </form>
    </div>
    
  )
}

export default SearchBar