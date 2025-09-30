async function getRecipes() {
  const ingredients = document.getElementById("ingredients").value;
  const apiKey = "78875b5d37b34896bd3520e4c29eff8d"; 
  const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=6&apiKey=${apiKey}`;

  document.getElementById("results").innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(url);
    const data = await res.json();

    let output = "";
    data.forEach(recipe => {
      output += `
        <div class="recipe">
          <img src="${recipe.image}" alt="${recipe.title}">
          <h3>${recipe.title}</h3>
          <a href="https://spoonacular.com/recipes/${recipe.title.replace(/ /g,'-')}-${recipe.id}" target="_blank">
            View Recipe
          </a>
        </div>
      `;
    });

    document.getElementById("results").innerHTML = output;

  } catch (error) {
    document.getElementById("results").innerHTML = "<p>Error fetching recipes. Check API key.</p>";
  }
}