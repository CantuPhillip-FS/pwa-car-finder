// Imports the SCSS stylesheet
import "./styles/index.scss";
// Import the car data
import data from "./assets/car-dataset.json";

// Grab the select dropdown inputs and assign them to variables
const yearDropDown = document.getElementById("yearChoices");
const makeDropDown = document.getElementById("makeChoices");
const modelDropDown = document.getElementById("modelChoices");

// Adding years to the yearDropDown
// Sort them and Use a Set to remove duplicate years
const allYears = new Set(data.map((car) => car.year).sort((a, b) => a - b));
// Loop through the Set and to add options
allYears.forEach((year) => {
  let yearOption = document.createElement("option");
  yearOption.value = year;
  yearOption.textContent = year;
  yearDropDown.appendChild(yearOption);
});

// First, create a utility function to reset the dropdowns
function resetSelect(selectEl, placeholderText, disabled = true) {
  selectEl.innerHTML = `<option value="null" selected>Select ${placeholderText}</option>`;
  selectEl.disabled = disabled;
}
// initial state of dropdowns
resetSelect(makeDropDown, "Make");
resetSelect(modelDropDown, "Model");

// Open up the makeDropDown
// filter the array based on chosen year
// create new Set of makes to apply to select dropdown
yearDropDown.addEventListener("change", () => {
  console.clear();
  resetSelect(makeDropDown, "Make", false);
  resetSelect(modelDropDown, "Model");
  if (yearDropDown.value !== "null") {
    let makeResults = data.filter(
      (car) => car.year === Number(yearDropDown.value)
    );
    const makesAvailable = new Set(makeResults.map((car) => car.Manufacturer));

    makesAvailable.forEach((make) => {
      let makeOption = document.createElement("option");
      makeOption.value = make;
      makeOption.textContent = make.toUpperCase();
      makeDropDown.appendChild(makeOption);
    });
  }
});
makeDropDown.addEventListener("change", () => {
  console.clear();
  resetSelect(modelDropDown, "Model", false);
  if (makeDropDown.value !== "null") {
    // This time I have to filter by both year and make
    let modelResults = data.filter(
      (car) =>
        car.year === Number(yearDropDown.value) &&
        car.Manufacturer === makeDropDown.value
    );
    const modelsAvailable = new Set(modelResults.map((car) => car.model));

    modelsAvailable.forEach((model) => {
      let modelOption = document.createElement("option");
      modelOption.value = model;
      modelOption.textContent = model.toUpperCase();
      modelDropDown.appendChild(modelOption);
    });
  }
});

/* -------------------------------------------------------------------------- */
/*                   Finally, add the car to the console 🚗                   */
/* -------------------------------------------------------------------------- */
modelDropDown.addEventListener("change", () => {
  console.clear();
  if (modelDropDown.value !== "null") {
    const carChosen = data.find(
      (car) =>
        car.year === Number(yearDropDown.value) &&
        car.Manufacturer === makeDropDown.value &&
        car.model === modelDropDown.value
    );
    console.log(carChosen);
  }
});
