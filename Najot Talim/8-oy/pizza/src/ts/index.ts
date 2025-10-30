import { Pizza, PizzaModel } from "./model/Pizza";
import { TemplateElement } from './../../node_modules/@swc/types/index.d';
import { testElement } from './../../node_modules/domutils/lib/esm/legacy';

const rootElement = document.querySelector(".root")!;

function pizzaElementCreator(pizza: PizzaModel): string {
  return `
   <div class="pizza">
    <h2>${pizza.title}</h2>
    <p class="toppings">${pizza.toppings.join(", ")}</p>
    <p>${pizza.description}</p>
    <span>${pizza.price}</span>
   </div>
  `
}

function pizzaTemplatesRender(pizzasTemplates: string[], parent: Element) {
  const templateElement = document.createElement("template")

  for (let t of pizzasTemplates) {
    templateElement.innerHTML += t;
  }

  parent.append(templateElement.content)
}


document.addEventListener("DOMContentLoaded", async () => {
  const pizzas = await Pizza.loadAll();
  const pizzaTemplates = pizzas.map(pizzaElementCreator);

  pizzaTemplatesRender(pizzaTemplates, rootElement)
})