import { updateUnits } from "./updateUnits.js";

export const updateData = (tempUnit) => {
    const currentTemp = document.querySelector('.main__current-temp span');
    const currentWind = document.querySelector('[data-id="wind"] span');
    const dayCards = document.querySelectorAll('.main__card');

    const toCelsius = (tempInFahr) => {
        return (tempInFahr - 32) * 5 / 9;
    };

    const toFahrenheit = (tempInCels) => {
        return (tempInCels * 9 / 5) + 32;
    };

    const toMph = (speedInKmh) => {
        return speedInKmh * 0.621371;
    };

    const toKmh = (speedInMph) => {
        return speedInMph * 1.60934;
    };

    const windSpeedConverter = tempUnit === 'f' ? toMph : toKmh;

    const tempConverter = tempUnit === 'f' ? toFahrenheit : toCelsius;

    const converter = (convertFunc, elem) => {
        let convertationRes = Math.round(convertFunc(+elem.textContent));
        elem.textContent = convertationRes;
    };

    converter(tempConverter, currentTemp);
    converter(windSpeedConverter, currentWind);
    updateUnits(tempUnit);

    dayCards.forEach(card => {
        const tempMax = card.querySelector('[data-id="max"]');
        const tempMin = card.querySelector('[data-id="min"]');

        converter(tempConverter, tempMax);
        converter(tempConverter, tempMin);
    });
};