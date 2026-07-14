const searchForm = document.getElementById("search-form")
const cityInput = document.getElementById("city-input")
const searchBtn = document.getElementById("search-btn")
const errorMessage = document.getElementById("error-message")
const cityName = document.getElementById("city-name")
const weatherDescription = document.getElementById("weather-description")
const weatherIcon = document.getElementById("weather-icon")
const temperature = document.getElementById("temperature")
const humidity = document.getElementById("humidity")
const windSpeed = document.getElementById("wind-speed")

const weatherElements = {
      cityName: cityName,
      weatherDescription: weatherDescription,
      weatherIcon: weatherIcon,
      temperature: temperature,
      humidity: humidity,
      windSpeed: windSpeed
}
      
searchForm.addEventListener("submit", async(event) => {
  event.preventDefault()
  const city = cityInput.value.trim()
  console.log(city)
  
  if (!city) {
    errorMessage.textContent = "Please enter a city name"
    return
  }
  errorMessage.textContent = ""
  
  try {
    searchBtn.textContent = "Searching..."
    
    const data = await getWeatherData(city)
    
    updateWeatherUI(data, weatherElements)
    
  } catch(error) {
    console.error(error.message)
    errorMessage.textContent = "City not found. Please check the spelling and try again."
  } finally {
    searchBtn.textContent = "Search"
  }
})

async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=42c481bcca5d91f73a03797b6529af9a&units=metric`;
    
    const response = await fetch(url)
    
    if (!response.ok) throw new Error(`Error ${response.status}`)
    
    const data = await response.json()
    
    return data
}

function updateWeatherUI(data, elements) {
    elements.cityName.textContent = data.name
    
    elements.temperature.textContent = Math.round(data.main.temp)
  
    elements.humidity.textContent = `${data.main.humidity}%`
    
    elements.windSpeed.textContent = `${data.wind.speed} km/h`
    
    elements.weatherDescription.textContent = data.weather[0].description
  
    elements.weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    elements.weatherIcon.alt = data.weather[0].description
}