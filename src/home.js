export function generateHome() {
  const content = document.querySelector("#content");
  const greeting = document.createElement("h2");
  greeting.textContent = "Welcome to Restaurant";
  content.appendChild(greeting);
}
