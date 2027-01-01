import { generateMenu } from "./menu.js";
import { generateHome } from "./home.js";
import { generateAbout } from "./about.js";
const content = document.querySelector("#content");
const homebtn = document.querySelector(".home");
const menubtn = document.querySelector(".menu");
const aboutbtn = document.querySelector(".about");
homebtn.addEventListener("click", () => {
  content.textContent = "";
  generateHome();
});
menubtn.addEventListener("click", () => {
  content.textContent = "";
  generateMenu();
});
aboutbtn.addEventListener("click", () => {
  content.textContent = "";
  generateAbout();
});
generateHome();
