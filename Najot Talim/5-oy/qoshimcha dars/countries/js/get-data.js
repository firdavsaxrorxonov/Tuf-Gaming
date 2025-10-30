import { baseUrl } from "./constants.js";

export async function getData() {
  const res = await fetch(baseUrl);
  console.log(res);
  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Xatolik yuz berdi!");
  }
}
