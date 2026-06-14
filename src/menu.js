export default function loadMenu() {
  const container = document.createElement("div");
  const drinks = [
    { name: "Java Espresso", price: "₹180" },
    { name: "Node Nitro Cold Brew", price: "₹220" },
    { name: "React Refresher Latte", price: "₹210" },
    { name: "Debugger's House Blend", price: "₹190" },
  ];

  const mains = [
    { name: "Full Stack Sandwich", price: "₹280" },
    { name: "Recursive Ravioli", price: "₹320" },
    { name: "Binary Burger", price: "₹350" },
    { name: "Algorithm Alfredo Pasta", price: "₹340" },
  ];

  const desserts = [
    { name: "Binary Brownies", price: "₹160" },
    { name: "Null Pointer Cheesecake", price: "₹180" },
    { name: "Segmentation Fault Sundae", price: "₹200" },
    { name: "Stack Overflow Tiramisu", price: "₹220" },
  ];

  function createSection(title, items) {
    const section = document.createElement("div");

    const heading = document.createElement("h2");
    heading.textContent = title;

    section.appendChild(heading);

    items.forEach((element) => {
      const card = document.createElement("div");
      card.classList.add("card");
      const heading = document.createElement("h2");
      heading.textContent = element.name;
      const price = document.createElement("p");
      price.textContent = element.price;
      card.appendChild(heading);
      card.append(price);
      section.append(card);
    });

    return section;
  }

  container.append(
    createSection("Drinks", drinks),
    createSection("Main Course", mains),
    createSection("Desserts", desserts),
  );
  return container;
}
