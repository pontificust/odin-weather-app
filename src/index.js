import { getData } from "./modules/modules.js";
import { showData } from "./modules/showData.js";
import { updateData } from "./modules/updateData.js";
import "./assets/css/styles.css";
import { updateUnits } from "./modules/updateUnits.js";

document.addEventListener('DOMContentLoaded', () => {
    let currentTempUnits = 'f';
    let currentUnitGroup = 'us';
    const inputTempUnit = document.querySelector('.main__units-wrapper');
    
    document.addEventListener('submit', async (e) => {
        e.preventDefault();
        const {location} = Object.fromEntries(new FormData(e.target));
        const data = await getData(process.env.WEATHER_KEY, location, currentUnitGroup);
        showData(data);
        updateUnits(currentTempUnits);
    });

    inputTempUnit.addEventListener('change', (e) => {
        if(e.target.checked && currentTempUnits !== e.target.value) {
            currentTempUnits = e.target.value;
            currentUnitGroup = currentTempUnits === 'f' ? 'us' : 'metric';
            updateData(currentTempUnits);
        }
    });
});