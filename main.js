async function getweather() {
    const cityElement = document.querySelector("#search").value;
    const apikey = "80ad578b287a53c86453160161d67ef4";
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${cityElement}&appid=${apikey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    console.log(data);
    document.querySelector("#city").innerHTML = data.name;
    document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector("#hum").innerHTML = data.main.humidity + "%";
    document.querySelector("#wind").innerHTML = data.wind.speed + " km/h";
    
    
}