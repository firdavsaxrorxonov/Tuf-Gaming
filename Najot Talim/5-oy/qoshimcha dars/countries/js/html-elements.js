const elLoader = document.querySelector(".js-loader"),
  elThemeSwitcherButton = document.getElementById("themeSwitcherButton"),
  elActions = document.getElementById("actions"),
  elSearchCountriesInput = document.getElementById("searchCountriesInput"),
  elSelectedRegion = document.getElementById("selectedRegion"),
  elSelectRegion = document.querySelectorAll(".js-select-region"),
  elCountries = document.getElementById("countries"),
  elCountryTemplate = document.getElementById("countryTemplate");

export {
  elLoader,
  elThemeSwitcherButton,
  elActions,
  elSelectedRegion,
  elSelectRegion,
  elCountries,
  elCountryTemplate,
  elSearchCountriesInput,
};
