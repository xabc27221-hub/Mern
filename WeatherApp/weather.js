const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "b0560424951ec7aebc729c4c0a1fde04";

weatherForm.addEventListener("submit",async event =>{

    event.preventDefault();
    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }catch(error){
            console.error(error);
            displayError(error);
        }
    }else{
        displayError("Please enter a city")
    }
});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    
    if(!response.ok){
        throw new Error("Could not fetch weather data");
    }
    return await response.json();
}

function displayWeatherInfo(data){
    const {name : city,
           main: {temp, humidity},
           weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDis = document.createElement("h1");
    const tempDis = document.createElement("p");
    const humidityDis = document.createElement("p");
    const descDis = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDis.textContent = city;
    tempDis.textContent = `${(temp-273).toFixed(1)}°C`;
    humidityDis.textContent = `Humidity: ${humidity}%`;
    descDis.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDis.classList.add("cityDis");
    tempDis.classList.add("tempDis");
    humidityDis.classList.add("humidityDis");
    descDis.classList.add("descDis");
    weatherEmoji.classList.add("WeatherEmoji");

    card.appendChild(cityDis);
    card.appendChild(tempDis);
    card.appendChild(humidityDis);
    card.appendChild(descDis);
    card.appendChild(weatherEmoji);

}

function getWeatherEmoji(weatherId){
    switch(true){
        case (weatherId >= 200 && weatherId < 300) :
            return "🌩";
        case (weatherId >= 300 && weatherId < 400) :
            return "🌧";
        case (weatherId >= 500 && weatherId < 600) :
            return "🌧";
        case (weatherId >= 600 && weatherId < 700) :
            return "❄";
        case (weatherId >= 700 && weatherId < 800) :
            return "🌫";
        case (weatherId === 800) :
            return "☀";
        case (weatherId >= 801 && weatherId < 810) :
            return "☁";
        default :
            return "❓";
    }
}
function displayError(msg){
    const errorDis = document.createElement("p");
    errorDis.textContent = msg;
    errorDis.classList.add("errorDis");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDis);
}