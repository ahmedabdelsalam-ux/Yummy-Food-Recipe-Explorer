let openNav = document.getElementById("open");
let closeNav = document.getElementById("close");
let sitNav = document.getElementById("sitNav");
let links = document.getElementById("links");
const searchByName = document.getElementById('searchByName');
const searchByFirstLetter = document.getElementById('SearchByFirstLetter');
let categories = document.getElementById('categories')
let data = document.getElementById('data');
let search = document.getElementById('search');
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

async function getMealsByName(name = "") {
  document.getElementById('loding').classList.replace('d-none', 'd-flex')
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
  let mealsData = await res.json();
  display(mealsData.meals || []);
  document.getElementById('loding').classList.replace('d-flex', 'd-none')
}

async function getMealsByFirstLetter(letter = "") {
  if (letter.length > 1) return; 
  document.getElementById('loding').classList.replace('d-none', 'd-flex')
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
  let mealsData = await res.json();
  display(mealsData.meals || []);
  document.getElementById('loding').classList.replace('d-flex', 'd-none')
}

function searchMealByName() {
  getMealsByName(searchByName.value);
}

function searchMealByLetter() {
  getMealsByFirstLetter(searchByFirstLetter.value);
}

function display(meals) {
  let cartona = '';

  if (meals.length === 0) {
    cartona = `<h2 class="text-white text-center">No Results Found</h2>`;
  }

  for (let i = 0; i < meals.length; i++) {
    cartona += `
      <div class="pointer carde col-lg-3 col-md-6" onclick="gotoDetails('${meals[i].idMeal}')">
        <div class="position-relative">
          <img class="w-100" src="${meals[i].strMealThumb}" alt="${meals[i].strMeal}" />
          <div class="content p-3">
            <h3>${meals[i].strMeal}</h3>
          </div>
        </div>
      </div>
    `;
  }
  data.innerHTML = cartona;
}

searchByName.addEventListener("keyup", searchMealByName);
searchByFirstLetter.addEventListener("keyup", searchMealByLetter);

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

function gotoDetails(mealId) {
  localStorage.setItem("mealId", mealId);
  window.open('details.html', '_self'); 
};
contact.addEventListener('click' ,function GotoContact() {
  window.open('contact.html' , '_self');
  
});

