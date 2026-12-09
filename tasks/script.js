var URL =
  "https://dummyjson.com/recipes?limit=10&skip=10&select=name,servings,image";

fetch(URL)
  .then((response) => response.json())
  .then((result) => {
    
    let recipes = result["recipes"];

    // container
    let container = document.getElementById("container");

    recipes.forEach((eachRecipe) => {
      let card = document.createElement("div");
      card.classList.add("card");
      
      let { name, servings, image } = eachRecipe;

      card.innerHTML = `<div class='card'>
      <img src='${image}' class='img'/>  
        <div class='card-body'>
            <h3>${name}</h3>
            <p>Servings : ${servings}</p>
        </div>
      </div>`;

      container.append(card);
    });

    document.body.append(container);
  })
  .catch((error) => {
    console.log(error);
  });
