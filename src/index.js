import "./css/main.css";
import displayWeather from "./displayWeather.js";
const searchBtn = document.querySelector("button");
searchBtn.addEventListener("click", () => {
  const input = document.getElementById("txtLocation");
  const location = input.value;
  if (location === "" || location === null) return;
  displayWeather(location);
});
