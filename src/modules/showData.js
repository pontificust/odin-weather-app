export const showData = ({ address, currentConditions, days}, manageSearchField) => {
    const currentTemp = document.querySelector('.main__current-temp span');
    const location = document.querySelector('.main__title-location');
    const currentHumidity = document.querySelector('[data-id="humidity"] span');
    const currentWind = document.querySelector('[data-id="wind-data"]');
    const currentRad = document.querySelector('[data-id="rad"] span');
    const currentUV = document.querySelector('[data-id="uv"] span');
    const dayCards = document.querySelectorAll('.main__card');

    const {temp, windspeed, uvindex, solarradiation, humidity} = currentConditions;
    days.forEach((val, idx) => {
        if(idx !== 0 && idx <= 5){
            const { datetime, tempmax, tempmin, icon } = val;
            const dayName = dayCards[idx - 1].querySelector('.main__card-title');
            const dayPic = dayCards[idx - 1].querySelector('.main__card-img');
            const dayTempMax = dayCards[idx - 1].querySelector('[data-id="max"]');
            const dayTempMin = dayCards[idx - 1].querySelector('[data-id="min"]');

            dayName.textContent = new Date(datetime).toLocaleDateString('en-US', {weekday: 'short'});
            dayTempMax.textContent = Math.round(tempmax);
            dayTempMin.textContent = Math.round(tempmin);
            import(`../assets/img/${icon}.png`).then((module) => {
                dayPic.src = module.default;
            });
        }
    });

    manageSearchField(false);
    location.textContent = address;
    currentTemp.textContent = Math.round(temp);
    currentHumidity.textContent = humidity;
    currentWind.textContent = windspeed;
    currentRad.textContent = solarradiation;
    currentUV.textContent = uvindex;

};