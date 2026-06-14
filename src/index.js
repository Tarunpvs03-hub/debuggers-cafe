import "./style.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";

const body = document.body;

const nav = document.createElement("nav");

const homeBtn = document.createElement("button");
homeBtn.textContent = "Home";

const menuBtn = document.createElement("button");
menuBtn.textContent = "Menu";

const contactBtn = document.createElement("button");
contactBtn.textContent = "Contact";

const themeBtn = document.createElement("button");
themeBtn.textContent = "🌙";
nav.append(homeBtn, menuBtn, contactBtn, themeBtn);

const content = document.createElement("div");
content.id = "content";
function render(page) {
  content.replaceChildren(page);
}
homeBtn.addEventListener("click", () => {
  render(loadHome());
});
menuBtn.addEventListener("click", () => {
  render(loadMenu());
});
contactBtn.addEventListener("click", () => {
  render(loadContact());
});

if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "☀️";
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
});
body.append(nav, content);
render(loadHome());
