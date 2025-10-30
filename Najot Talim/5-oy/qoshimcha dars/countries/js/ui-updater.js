import { elCountries, elCountryTemplate } from "./html-elements.js";

export function uiUpdater(array) {
  array.forEach((element) => {
    const {
      name: { common },
      flags: { svg },
      population,
      region,
      capital
    } = element;
    console.log(element);

    const copy = elCountryTemplate.content.cloneNode(true);
    copy.querySelector(".js-country-name").textContent = common;
    copy.querySelector(".js-flag").src = svg;
    copy.querySelector(".js-population").textContent = population
    copy.querySelector(".js-region").textContent = region
    copy.querySelector(".js-capital").textContent = capital

    elCountries.appendChild(copy);
  });
}
