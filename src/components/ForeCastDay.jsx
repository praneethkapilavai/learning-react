import React from 'react'

function ForeCastDay({data}) {
  // console.log(data)
  return (
      <div className="shadow text-center">
        <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} style={{width:"100px"}} alt={data.weather[0].description}/>
        <small>{data.dt_txt}</small>
        <p className="m-0">{data.main.temp}℃</p>
      </div>
  )
}

export default ForeCastDay