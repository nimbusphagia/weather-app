import "./css/main.css";
import displayWeather from "./displayWeather.js";

const cityInput = document.getElementById("txtCity");
const countryInput = document.getElementById("txtCountry");
const form = document.querySelector("form");

cityInput.addEventListener("input", () => {
  if (cityInput.validity.valueMissing) {
    cityInput.setCustomValidity("Please enter a city name.");
  } else if (cityInput.validity.tooShort) {
    cityInput.setCustomValidity("City name is too short.");
  } else {
    cityInput.setCustomValidity("");
  }
});
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const city = cityInput.value.trim();
  const country = countryInput.value.trim();
  const location = `${city}${country ? "," + country : ""}`;

  displayWeather(location);
});
