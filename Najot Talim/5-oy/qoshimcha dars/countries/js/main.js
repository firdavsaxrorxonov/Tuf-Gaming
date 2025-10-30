import { getData } from "./get-data.js";
import { loader } from "./loader.js";
import { uiUpdater } from "./ui-updater.js";

// Loader

// Theme switcher

// Request and send data to uiUpdater
loader(true);
getData()
  .then((res) => {
    uiUpdater(res);
  })
  .catch((error) => {
    alert(error.message);
  })
  .finally(() => {
    loader(false);
  });
// Search countries

// Filter countries
