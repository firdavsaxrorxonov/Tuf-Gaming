import cssClassModifiers from "./css-class-modifiers.js";
import { elLoader } from "./html-elements.js";

export function loader(boolean = false) {
  const { loaderWrapperNone } = cssClassModifiers;
  if (boolean) {
    elLoader.classList.remove(loaderWrapperNone);
  } else {
    elLoader.classList.add(loaderWrapperNone);
  }
}
