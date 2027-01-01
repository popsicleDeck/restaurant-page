export function generateAbout() {
  const content = document.querySelector("#content");
  const description = document.createElement("p");
  description.textContent =
    "Our ingredients are sourced daily from reputable sources to ensure their freshnes. Lorem ipsum boom boom shakalaka.";
  content.appendChild(description);
}
