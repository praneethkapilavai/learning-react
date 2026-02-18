import React from 'react'
import SearchBar from './SearchBar'
import CurrentWeatherCard from './CurrentWeatherCard'
import ForeCastDay from './ForeCastDay'
import { useState  , useEffect} from 'react'

function WeatherPage() {

    const apiKey = '7c21e6273acf378a80cda1079776146d'
    const currWeatherURL = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}'
    const forecastDayURL = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}'

    const [currWeather , setCurrentWeather] = useState(null)
    const [forecaseWeather , setForeCastWeather] = useState(null)
    const [city , setCity] = useState("Hyderabad")
    const [error , setError] = useState(null)
    const [isLoading , setIsLoading] = useState(false)

    async function fetchData(){
        setIsLoading(true)
        setError(null)
        try{
            // fetch current weather data
            let currRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            
            // fetch forecast weather data
            let foreCastRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city }&appid=${apiKey}&units=metric`)

            if(currRes.status != 200 ||  foreCastRes.status != 200) {
                throw new Error("City Not Found")
            }

            const currResData = await currRes.json()
            const foreCastResData = await foreCastRes.json()

            // console.log("Curr : " , currResData)
            // console.log("ForeCast : " , foreCastResData)

            // update State
            setCurrentWeather(currResData)
            setForeCastWeather(foreCastResData)

            
            
        }
        catch(err){
            setError("Failed to fetch Data")
            setCurrentWeather(null)
            setForeCastWeather(null)
        }
        finally{
            setIsLoading(false)
        }

    }

    useEffect(()=>{
        fetchData()
    }, [])

  return (
    <div className='container'>
        <SearchBar/>
        {/* pass current data as props only if its not cull */}
        {
           currWeather!=null && <CurrentWeatherCard data = {currWeather} city = {city}/>
        }
        {
            forecaseWeather!=null && <ForeCastDay data = {forecaseWeather} city = {city}/>
        }
    </div>
  )
}

export default WeatherPage