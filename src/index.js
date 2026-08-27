import { getData } from "./modules/modules.js";
import { showData } from "./modules/showData.js";
import { updateData } from "./modules/updateData.js";
import "./assets/css/styles.css";
import { updateUnits } from "./modules/updateUnits.js";
import { manageSearchField } from "./modules/manageSearchField.js";

document.addEventListener("DOMContentLoaded", () => {
  let currentTempUnits = "f";
  let currentUnitGroup = "us";
  const inputTempUnit = document.querySelector(".header__units-wrapper");
  const cog = document.querySelector(".cog__wrapper");

  document.addEventListener("submit", async (e) => {
    try {
      e.preventDefault();

      const { location } = Object.fromEntries(new FormData(e.target));
      manageSearchField(true);
      cog.classList.add("active");
      const data = await getData(
        process.env.WEATHER_KEY,
        location,
        currentUnitGroup,
      );
      showData(data, manageSearchField);
      cog.classList.remove("active");
      updateUnits(currentTempUnits);
    } catch (error) {
      manageSearchField(false);
      cog.classList.remove("active");

      alert("Error: Location not found. Please try again.");
      console.error(error);
    }
  });

  inputTempUnit.addEventListener("change", (e) => {
    if (e.target.checked && currentTempUnits !== e.target.value) {
      e.target.parentNode.classList.add("checked");
      e.target.parentNode.previousElementSibling?.classList.remove("checked");
      e.target.parentNode.nextElementSibling?.classList.remove("checked");
      currentTempUnits = e.target.value;
      currentUnitGroup = currentTempUnits === "f" ? "us" : "metric";
      updateData(currentTempUnits);
    }
  });
});
