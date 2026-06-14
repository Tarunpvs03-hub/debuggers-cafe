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

nav.append(homeBtn, menuBtn, contactBtn);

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
body.append(nav, content);
