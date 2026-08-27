export const updateUnits = (tempUnit) => {
  const tempUnitElem = document.querySelector(
    ".main__current-temp span",
  ).nextElementSibling;
  const windUnitElem = document.querySelector(
    '[data-id="wind"] span',
  ).nextElementSibling;

  tempUnitElem.textContent = `°${tempUnit}`;
  windUnitElem.textContent = tempUnit === "f" ? " mph" : " kmh";
};
