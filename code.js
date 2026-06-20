async function getWeatherData() {

    const cityName = document.querySelector("#cityInput").value;

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ca018df54353f065aaed7d802825b8be`
        );

        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {
            document.querySelector("#dataResult").innerHTML =
                `<h3 class="text-danger">${data.message}</h3>`;
            return;
        }

        renderData(data);

    } catch (error) {

        console.log(error);

        document.querySelector("#dataResult").innerHTML =
            `<h3 class="text-danger">Something went wrong</h3>`;
    }

    document.querySelector("#cityInput").value = '';
}

function renderData(data) {

    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }
    );

    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }
    );
    const video = document.getElementById("weatherVideo");
    const source = document.getElementById("videoSource");

    console.log(video);
    console.log(source);
    switch (data.weather[0].main.toLowerCase()) {
        case "clear":
            video.src = "./sunny.mp4";
            break;

        case "clouds":
            video.src = "./cloudy.mp4";
            break;

        case "rain":
        case "drizzle":
            video.src = "./raining.mp4";
            break;

        case "thunderstorm":
            video.src = "./thunder.mp4";
            break;

        case "snow":
            video.src = "./snow.mp4";
            break;

        case "mist":
        case "fog":
        case "haze":
        case "smoke":
            video.src = "./mist.mp4";
            break;

        default:
            video.src = "./cloudy.mp4";
    }

    video.load();
    video.play();

    document.querySelector("#dataResult").innerHTML = `
        <div class="card p-3 mt-3 shadow bg-primary-subtle">

            <h3>${data.name} (<i>${data.sys.country}</i>)</h3>

            <p><b>🌡 Temperature:</b> ${data.main.temp} °C</p>

            <p><b>💧 Humidity:</b> ${data.main.humidity}%</p>

            <p><b>💨 Wind Speed:</b> ${data.wind.speed} m/s</p>

            <p><b>🌅 Sunrise:</b> ${sunrise}</p>

            <p><b>🌇 Sunset:</b> ${sunset}</p>

            <p><b>Weather<b> :
                ${data.weather[0].description}
            </p>

            <img 
                src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
                alt="weather icon"
                width="100"
            />

        </div>
    `;
}