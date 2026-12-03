var URL =
  "https://dummyjson.com/products?limit=10&skip=10&select=title,price,category";

fetch(URL)
  .then((response) => {
    // first then block
    return response.json();
  })
  .then((result) => {
    // second then block
    // start of code
    let products = result.products; // 10 products

    let container = document.createElement("div");
    container.classList.add("container");

    products.forEach((item) => {
      // id
      let id = item.id;
      let title = item.title;
      let price = item.price;
      let category = item.category;

      console.log(id, title, price, category);

      // creating my card
      let card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
      <div>
        <h3>${id}</h3>
        <p>${title}</p>
        <h1>${price}</h1>
        <p>${category}</p>
      </div>
      `;

      container.appendChild(card);
    });

    // end of the code
    document.body.appendChild(container);
  })
  .catch((err) => {
    console.log("Unable to contact server");
  });
