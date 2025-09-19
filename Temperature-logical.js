// Get DOM elements
const tempInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const resultDiv = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");

// Conversion Function
convertBtn.addEventListener("click", () => {
  let tempValue = parseFloat(tempInput.value);
  let unit = unitSelect.value;

  // Input Validation
  if (isNaN(tempValue)) {
    resultDiv.textContent = "⚠️ Please enter a valid number!";
    resultDiv.style.color = "red";
    return;
  }

  let resultText = "";

  if (unit === "celsius") {
    let fahrenheit = (tempValue * 9/5) + 32;
    let kelvin = tempValue + 273.15;
    resultText = `${tempValue}°C = ${fahrenheit.toFixed(2)}°F | ${kelvin.toFixed(2)}K`;
  } 
  else if (unit === "fahrenheit") {
    let celsius = (tempValue - 32) * 5/9;
    let kelvin = (tempValue - 32) * 5/9 + 273.15;
    resultText = `${tempValue}°F = ${celsius.toFixed(2)}°C | ${kelvin.toFixed(2)}K`;
  } 
  else if (unit === "kelvin") {
    let celsius = tempValue - 273.15;
    let fahrenheit = (tempValue - 273.15) * 9/5 + 32;
    resultText = `${tempValue}K = ${celsius.toFixed(2)}°C | ${fahrenheit.toFixed(2)}°F`;
  }

  resultDiv.style.color = "black";
  resultDiv.textContent = resultText;
});
