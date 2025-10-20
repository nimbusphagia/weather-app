const displayWeather = (location) => {
  const loading = document.querySelector(".loading");

  async function fetchData() {
    try {
      if (loading) loading.style.display = "flex";
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&include=days&key=RA6V39VMDCPTURYDF92CSJ7KM&contentType=json`,
      );

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      return data;
    } catch (err) {
      console.error("Error fetching weather data:", err);
    } finally {
      if (loading) loading.style.display = "none";
    }
  }

  async function displayData() {
    const data = await fetchData();
    console.log(data);
    if (!data) return;

    const today = data.days[0];
    const projections = data.days.slice(1, 6);

    const weatherInfo = {
      city: data.resolvedAddress,
      temp: today.temp,
      conditions: today.conditions,
      minMax: `H: ${today.tempmax}°C  L: ${today.tempmin}°C`, // swapped to correct order
    };
    document.querySelector(".weatherData").style.display = "flex";
    document.querySelector(".weatherDescription").textContent =
      today.description;
    document.querySelector(".weatherProjections").innerHTML = "";

    const { city, temp, conditions, minMax } = weatherInfo;
    displayToday(city, temp, conditions, minMax);

    projections.forEach((d) => {
      if (d) displayDayNode(d.datetime, d.temp);
    });
  }

  function displayToday(city, temp, conditions, minMax) {
    const display = document.querySelector(".weatherDisplay");
    if (!display) {
      console.error("No .weatherDisplay element found!");
      return;
    }

    display.style.display = "block"; // ✅ fixed

    const txtCity = document.querySelector(".city");
    const txtTemp = document.querySelector(".temperature");
    const txtConditions = document.querySelector(".conditions");
    const txtMinMax = document.querySelector(".minMax");

    if (txtCity) txtCity.textContent = city;
    if (txtTemp) txtTemp.textContent = `${temp}°C`;
    if (txtConditions) txtConditions.textContent = conditions;
    if (txtMinMax) txtMinMax.textContent = minMax;
  }

  function displayDayNode(longDate, temp) {
    const parent = document.querySelector(".weatherProjections");
    if (!parent) {
      console.error("No .weatherProjections element found!");
      return;
    }

    const container = document.createElement("div");
    const txtDate = document.createElement("h4");
    const txtTemp = document.createElement("h3");

    container.classList.add("dayItem");
    container.appendChild(txtDate);
    container.appendChild(txtTemp);

    const date = new Date(longDate);
    const options = { weekday: "short", month: "short", day: "numeric" };
    const formattedDate = date.toLocaleDateString(undefined, options);

    txtDate.textContent = formattedDate;
    txtTemp.textContent = `${temp}°C`;

    parent.appendChild(container);
  }
  const placeholder = document.querySelector(".indication");
  if (placeholder != null) placeholder.remove();
  displayData();
};

export default displayWeather;
