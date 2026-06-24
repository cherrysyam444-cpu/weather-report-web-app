async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "c1c7c813e8c8952a2b667426f982bfcd";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            document.getElementById("result").innerHTML =
            "City not found!";
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;

    } catch(error) {

        document.getElementById("result").innerHTML =
        "Error fetching weather data";

    }
}