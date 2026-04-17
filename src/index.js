import { getData } from "./modules/modules.js";
import "./assets/css/styles.css";

document.addEventListener('DOMContentLoaded', () => {
    
    document.addEventListener('submit', (e) => {
        e.preventDefault();
        const {location} = Object.fromEntries(new FormData(e.target));
        getData(process.env.WEATHER_KEY, location);
    });
});