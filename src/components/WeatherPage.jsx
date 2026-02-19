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
    const [foreCastWeather , setForeCastWeather] = useState(null)
    const [city , setCity] = useState("Hyderabad")
    const [error , setError] = useState(null)
    const [isLoading , setIsLoading] = useState(false)


    const handleSearch = (newCity) =>{
        if(newCity != null){
            setCity(newCity)
            setError(null)
            setIsLoading(false)
            setError(null)
        }
    }


    async function fetchData(){
        setIsLoading(true)
        setError(null)
        try{
            // fetch current weather data
            let currRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            
            // fetch forecast weather data
            let foreCastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)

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
            setError(`Failed to fetch Data in City ${city}`)
            setCurrentWeather(null)
            setForeCastWeather(null)
        }
        finally{
            setIsLoading(false)
        }

    }

    useEffect(()=>{
        fetchData()
    }, [city])

  return (
    <div className='container'>
        <SearchBar handleSearch = {handleSearch}  />
        {/* pass current data as props only if its not cull */}

        {
            error != null && <div className='bg-danger text-white fs-2 p-4 '>
                {error}
            </div>
        }

        {
           currWeather!=null && <CurrentWeatherCard data = {currWeather} city = {city}/>
        }
        {
           foreCastWeather != null &&
            <div className='d-flex overflow-x-auto'> 
                { foreCastWeather.list.map((foreCastObj , index) => <ForeCastDay data = {foreCastObj} key = {index} /> )}    
            </div>
        }
    </div>
  )
}

export default WeatherPage