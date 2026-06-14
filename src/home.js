export default function loadHome() {
  const container = document.createElement("div");
  container.classList.add("home-page");
  const title = document.createElement("h1");
  title.textContent = "Debugger's Café";

  const tagline = document.createElement("p");
  tagline.textContent = "Brewing solutions since the first semicolon.";

  const para = document.createElement("p");
  para.textContent =
    "Fuel your next breakthrough with handcrafted coffee, delicious bites, and a cozy atmosphere designed for developers. Whether you're solving LeetCode problems or deploying your latest project, Debugger's Café is your perfect coding companion.";
  container.append(title, tagline, para);

  return container;
}
