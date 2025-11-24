let openNav = document.getElementById("open");
let closeNav = document.getElementById("close");
let sitNav = document.getElementById("sitNav");
let links = document.getElementById("links");
let data = document.getElementById('data');
let search = document.getElementById('search');
let categories = document.getElementById('categories')
let area = document.getElementById('area');
let contact = document.getElementById('contact');
let ingredients = document.getElementById('ingredients');


openNav.addEventListener("click", function () {
  sitNav.style.left = 0;
  openNav.classList.replace("d-block", "d-none");
  closeNav.classList.replace("d-none", "d-block");
  links.style.transform = "translateY(0)";
  links.style.opacity = "1";
  links.style.transitionDelay = ".2s";
});
closeNav.addEventListener("click", function () {
  sitNav.style.left = "-228px";
  openNav.classList.replace("d-none", "d-block");
  closeNav.classList.replace("d-block", "d-none");
  links.style.transform = "translateY(20px)";
  links.style.opacity = "0";
  links.style.transition = ".3s";
});


search.addEventListener('click' ,function Gotosearch() {
  window.open('search.html' , '_self');
  
});

categories.addEventListener('click' ,function GotoCategories() {
  window.open('category.html' , '_self');
  
});
area.addEventListener('click' ,function GotoArea() {
  window.open('area.html' , '_self');
  
});

ingredients.addEventListener('click' ,function GotoIngredients() {
  window.open('Ingredients.html' , '_self');
  
});
contact.addEventListener('click' ,function GotoContact() {
  window.open('contact.html' , '_self');
  
});

async function showMealsData(mealId) {
   document.getElementById('loding').classList.replace('d-none', 'd-flex')
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
  let mealsDetails = await res.json();
  displayDetails(mealsDetails.meals);
  document.getElementById('loding').classList.replace('d-flex', 'd-none')
}

function displayDetails(data) {
  let cartona = '';

  for (let i = 0; i < data.length; i++) {
    let ingredients = "";

    for (let x = 1; x <= 20; x++) {
      if (data[i][`strIngredient${x}`] && data[i][`strIngredient${x}`].trim() !== "") {
        ingredients += `
          <li class="alert alert-info m-2 p-1">
            ${data[i][`strMeasure${x}`]} ${data[i][`strIngredient${x}`]}
          </li>`;
      }
    }

    cartona += `
    <div class="col-md-4 text-center">
      <img class="w-100 rounded-3" src="${data[i].strMealThumb}" alt="meal" />
      <h2 class="text-light mt-3">${data[i].strMeal}</h2>
    </div>

    <div class="col-md-8">
      <h2 class="text-light">Instructions</h2>
      <p class="text-light">${data[i].strInstructions}</p>

      <h3 class="text-light"><span class="fw-bold">Area :</span> ${data[i].strArea}</h3>
      <h3 class="text-light"><span class="fw-bold">Category :</span> ${data[i].strCategory}</h3>

      <h3 class="text-light mt-3">Recipes :</h3>
      <ul class="list-unstyled d-flex flex-wrap">
        ${ingredients}
      </ul>

      <h3 class="text-light my-3">Tags :</h3>
      <a href="${data[i].strSource || '#'}" target="_blank" class="btn btn-success m-1">Source</a>
      <a href="${data[i].strYoutube || '#'}" target="_blank" class="btn btn-danger m-1">Youtube</a>
    </div>
    `;
  }

  document.getElementById("rowData").innerHTML = cartona;
}

document.addEventListener("DOMContentLoaded", () => {
  let mealId = localStorage.getItem("mealId");

  if (mealId) {
    showMealsData(mealId);
  }
});