async function loadProducts() {
  const response = await fetch(API_BASE_URL + "/products");
  const products = await response.json();

  let containerClothing = document.getElementById("containerClothing");
  let containerAccessories = document.getElementById("containerAccessories");

  containerClothing.innerHTML = "";
  containerAccessories.innerHTML = "";

  products.forEach(p => {
    // IMPORTANT: convert backend fields to frontend fields
    let formatted = {
      id: p.id,
      name: p.title,
      brand: p.brand || "No Brand",
      price: p.price,
      preview: p.image,
      isAccessory: p.category === "accessories"
    };

    if (formatted.isAccessory) {
      containerAccessories.appendChild(dynamicClothingSection(formatted));
    } else {
      containerClothing.appendChild(dynamicClothingSection(formatted));
    }
  });
}

loadProducts();
