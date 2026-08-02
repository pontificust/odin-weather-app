import { getData } from "./modules/modules.js";
import { showData } from "./modules/showData.js";
import "./assets/css/styles.css";

document.addEventListener('DOMContentLoaded', () => {
    
    document.addEventListener('submit', async (e) => {
        e.preventDefault();
        const {location} = Object.fromEntries(new FormData(e.target));
        const data = await getData(process.env.WEATHER_KEY, location);
        showData(data);
    });
});