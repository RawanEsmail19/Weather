const searchInput = document.getElementById("searchInput");
const weatherCards = document.getElementById("row");


async function getWeather(city){
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=ad85eb9b9ca6446c8a712630251009&q=${city}&days=3`);
    const data = await response.json();
     displayWeather(data);
}

function getUserLocation(){
   if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        await getWeather(`${lat},${lon}`);
      },(error) => {
        console.log("User denied location or error:", error);
        getWeather("cairo");
      }
    );
  } else {
    getWeather("cairo");
  }
}


function formatApiDate(apiDate, locale = "en-US") {
  const dateObj = new Date(apiDate);
  return {
    dayName: dateObj.toLocaleDateString(locale, { weekday: "long" }),
    formatted: dateObj.toLocaleDateString(locale, { month: "long", day: "numeric" })
  };
}

function displayWeather(data) {
    const today = formatApiDate(data.forecast.forecastday[0].date, "en-US");
   const second = formatApiDate(data.forecast.forecastday[1].date, "en-US");
   const third = formatApiDate(data.forecast.forecastday[2].date, "en-US");

    cartona=`<div class="col-md-4 pe-0">
                    <div class="today forcast">
                        <div class="forcast-header">
                          <div class="day">${today.dayName}</div>
                          <div class="date">${today.formatted}</div>
                        </div>
                        <div class="forcast-content">
                          <div class="location">${data.location.name}</div>
                          <div class="degree">
                              <div class="num"> ${data.forecast.forecastday[0].day.maxtemp_c}<sup>o</sup>C</div>
                              <div class="forcast-icon">
                                  <img src="${data.current.condition.icon}" alt="icon">
                              </div>
                          </div>
                          <div class="custom">${data.current.condition.text}</div>
                          <span>
                            <img src="https://routeweather.netlify.app/images/icon-umberella@2x.png" alt="umbrella" width="21" height="21">
                            20%
                          </span>
                          <span>
                              <img src="https://routeweather.netlify.app/images/icon-wind@2x.png" alt="icon" width="23" height="21">
                              18km/h
                          </span>
                          <span>
                              <img src="https://routeweather.netlify.app/images/icon-compass@2x.png" alt="icon" width="21" height="21">
                              East
                          </span>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 ps-0 pe-0">
                    <div class="secondday forcast">
                        <div class="forcast-header">
                          <div class="day">${second.dayName}</div>
                        </div>
                        <div class="forcast-content">
                          <div class="forcast-icon">
                              <img src="${data.forecast.forecastday[1].day.condition.icon}" alt="icon" width="48">
                          </div>
                          <div class="degree">
                              <div class="num">${data.forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>C</div>
                          </div>
                          <small>${data.forecast.forecastday[1].day.mintemp_c}<sup>o</sup></small>
                          <div class="custom">${data.forecast.forecastday[1].day.condition.text}</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 ps-0">
                    <div class="thirdday forcast">
                        <div class="forcast-header">
                          <div class="day">${third.dayName}</div>
                        </div>
                        <div class="forcast-content">
                            <div class="forcast-icon">
                                <img src="${data.forecast.forecastday[2].day.condition.icon}" alt="icon" width="48">
                            </div>
                            <div class="degree">
                                <div class="num">${data.forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>C</div>
                            </div>
                            <small>${data.forecast.forecastday[2].day.mintemp_c}<sup>o</sup></small>
                            <div class="custom">${data.forecast.forecastday[2].day.condition.text}</div>
                        </div>
                    </div>
                </div>`
                weatherCards.innerHTML = cartona;
}
  getUserLocation();
// I used input and i know it's case senstive to del , esc and etc but i need it case senstive to variable in input
searchInput.addEventListener("input",function(){
   city= searchInput.value.trim();
   if(city === ""){
     getWeather("cairo")
   }
   else{
      getWeather(city)
   }
})