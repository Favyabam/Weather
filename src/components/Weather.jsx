import React, { useEffect, useRef, useState } from 'react'
import { assets } from "../assets/assets"

const Weather = () => {

  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);

  const allIcons = {
    "01d": assets.clear,
    "01n": assets.clear,
    "02d": assets.cloud,
    "02n": assets.cloud,
    "03d": assets.cloud,
    "03n": assets.cloud,
    "04d": assets.drizzle,
    "04n": assets.drizzle,
    "09d": assets.shower,
    "09n": assets.shower,
    "10d": assets.rain,
    "10n": assets.rain,
    "11d": assets.thunder,
    "11n": assets.thunder,
    "13d": assets.snow,
    "13n": assets.snow,
  }

  async function search(city) {
    if (city === "") {
      alert("Enter city name!!!");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }
      console.log(data);
      const icon = allIcons[data.weather[0].icon] || assets.clear;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      });
    } catch (error) {
      setWeatherData(false);
      console.error(error);
    }
  }

  useEffect(()=>{
    search("Abuja")
  },[])

  return (
    <div className='place-self-center p-10 rounded-xl flex items-center flex-col bg-slate-900' >
      <div className='flex items-center gap-3'>
        <input ref={inputRef} type="text" placeholder='search' className='h-10 border-none outline-none rounded-[40px] pl-6.5 text-gray-800 bg-cyan-50 text-[18px]' />
        <img onClick={()=>search(inputRef.current.value) } src={assets.search} alt="search_icon" className='w-9 p-3 rounded-[50%] bg-cyan-50 cursor-pointer' />
      </div>

      {weatherData?<>
      <img src={weatherData.icon} alt="clear_icon" className='w-[135px] my-[20px] mx-0' />
      <p className='text-amber-50 text-[45px]'>{weatherData.temperature}</p>
      <p className='text-amber-50 text-[30px]'>{weatherData.location}</p>
      <div className='w-[100%] mt-10 text-amber-50 flex justify-between'>

        {/*----Left Hand Side--*/}
        <div className='flex items-start gap-3 text-[18px]'>
          <img src={assets.humidity} alt="humidity_icon" className='w-6.5 mt-[10px]' />
          <div>
            <p>{weatherData.humidity} %</p>
            <span className='block text-[16px]'>Humidity</span>
          </div>
        </div>
        
        {/*----righthand Side--*/}
        <div className='flex items-start gap-3 text-[18px]'>
          <img src={assets.wind} alt="wind_icon" className='w-6.5 mt-[10px]' />
          <div>
            <p>{weatherData.windSpeed} km/h</p>
            <span className='block text-[16px]'>Wind Speed</span>
          </div>
        </div>


      </div>
      </>:<></>}

      
    </div>
  )
}

export default Weather
