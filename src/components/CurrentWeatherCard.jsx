import React from 'react'

function CurrentWeatherCard(props) {
    // console.log("Props : ",props)
    
    let {data , city} = props

  return (
    <div className='bg-light p-5'>
        <h2 className="display-4 mb-4">Current Weather in <span style={{color : "blue"}}> {city} </span></h2>
        <div className='flex justify-content-center'>
           <div className="d-flex align-items-center gap-1">
                <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt={data.weather[0].description}/>
                <p className="fs-1 m-0">{data.main.temp} ℃</p>
            </div>
            <p className="fs-5">{data.weather[0].description}</p>
            <p className="fs-5">Wind : {data.wind.speed}</p>
            <p className="fs-5 ">Humidity : {data.main.humidity}</p>
        </div>

    </div>
  )
}

export default CurrentWeatherCard 