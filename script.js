const apiKey = "ed31a59677eeeeaf6fa0c341cd98fe28";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const city1 = document.querySelector(".city");
const temp = document.querySelector(".temp");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const box = document.querySelector(".search input");
const button = document.querySelector(".search button");
const image = document.querySelector(".weather-icon");

async function checkweather(city) {

  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();
    console.log(data);

    city1.innerHTML = data.name;
    temp.innerHTML = Math.round(data.main.temp) + "°c";
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
      image.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      image.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      image.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      image.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      image.src = "images/mist.png";
    } else if (data.weather[0].main == "Snow") {
      image.src = "images/snow.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

button.addEventListener("click", () => {
  if (box.value.trim() === "") {
    alert("Enter city name");
    return;
  }
  checkweather(box.value);
});

box.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkweather(box.value);
  }
});
