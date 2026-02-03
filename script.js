async function getWeather() {
    const city = document.getElementById("city").value;
    // const api = "https://api.openweathermap.org/data/    // 2.5/weather?lat={lat}&lon={lon}&appid={API key}";
const apiKey =  "6b58aef4f57b0e4e7274f006eb9512e8";
    if (city === "") {
        alert("Please enter a city name");
    return;
    }

    const url =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;



    try{
        const response = await fetch(url);
        const data = await response.json();
    
        document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;

        document.getElementById("description").innerText = `Description: ${data.weather[0].description}`;

        document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity} %`;

        document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;



        
    
} catch (error) {
    alert("City not found. Please enter a valid city name.");
}
}

// global function i.e html can access it
    function resetApp(){
        // input field reset
        document.getElementById("city").value = "";

        // result reset

        document.getElementById("temperature").innerText = "";
        document.getElementById("description").innerText = "";
        document.getElementById("humidity").innerText = "";
        document.getElementById("wind").innerText = "";
// focus back to input field
        document.getElementById("city").focus();

    }