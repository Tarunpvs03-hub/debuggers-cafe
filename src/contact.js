export default function loadContact() {
  const container = document.createElement("div");

  container.classList.add("contact-page");
  const heading = document.createElement("h1");
  heading.textContent = "Contact - info";
  const address = document.createElement("p");
  address.innerHTML = `📍 Web Dev Street <br> Code City, 100101`;
  const email = document.createElement("h4");
  email.textContent = "📧 tatts@debuggerscafe.dev";
  const number = document.createElement("h4");
  number.textContent = "📞 +91 8790202649";
  const openingHrs = document.createElement("p");
  openingHrs.innerHTML = `🕒 Opening Hours<br>
   Monday - Friday : 8 AM - 11 PM<br>
   Saturday         : 10 AM - Midnight<br>
   Sunday           : Closed
   
   
   `;
  const closingLine = document.createElement("h3");
  closingLine.textContent = "Fueling developers one cup at a time.";
  container.append(heading, address, email, number, openingHrs, closingLine);
  return container;
}
